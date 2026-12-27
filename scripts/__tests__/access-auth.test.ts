/** Ověření Access tokenu: podvržené a neplatné přihlášení nesmí projít. */
import { generateKeyPairSync, sign, type KeyObject } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getEditorEmail, isSameOrigin } from '../../functions/_shared/access';
import { onRequest as cms } from '../../functions/api/cms/[[path]]';
import { onRequest as transition } from '../../functions/api/workflow/transition';
import { onRequestGet as reports } from '../../functions/api/admin/reports';
import { onRequestPost as report } from '../../functions/api/report-issue';
import { onRequestPost as suggest } from '../../functions/api/ai/suggest';
import { onRequest as adminGate } from '../../functions/admin/_middleware';

const real = generateKeyPairSync('rsa', { modulusLength: 2048 });
const attacker = generateKeyPairSync('rsa', { modulusLength: 2048 });
const EMAIL = 'editor@example.com';
const SITE = 'https://web.example';
const now = () => Math.floor(Date.now() / 1000);

let team = 0;
let env: { ACCESS_TEAM_URL: string; ACCESS_AUD: string; GITHUB_BOT_PAT: string };
let fetchMock: ReturnType<typeof vi.fn>;

const b64 = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');

function token(claims: Record<string, unknown> = {}, key: KeyObject = real.privateKey, header = {}) {
  const body =
    b64({ alg: 'RS256', kid: 'k1', ...header }) +
    '.' +
    b64({ iss: env.ACCESS_TEAM_URL, aud: ['app-1'], email: EMAIL, exp: now() + 600, ...claims });
  return `${body}.${sign('RSA-SHA256', Buffer.from(body), key).toString('base64url')}`;
}

const req = (path = '/', headers: Record<string, string> = {}, init: RequestInit = {}) =>
  new Request(SITE + path, { ...init, headers });
const jwt = (t: string) => ({ 'Cf-Access-Jwt-Assertion': t });
const FORGED = { 'Cf-Access-Authenticated-User-Email': EMAIL, Origin: SITE };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const run = (fn: any, request: Request): Promise<Response> =>
  fn({ request, env, next: async () => new Response('admin') });
const githubCalls = () => fetchMock.mock.calls.filter(([u]) => String(u).includes('api.github.com'));

beforeEach(() => {
  // Vlastní adresa týmu pro každý test, aby se nesdílela paměť klíčů.
  env = { ACCESS_TEAM_URL: `https://team-${++team}.example`, ACCESS_AUD: 'app-0, app-1', GITHUB_BOT_PAT: 'pat' };
  fetchMock = vi.fn(async (url: string) =>
    String(url).endsWith('/cdn-cgi/access/certs')
      ? Response.json({ keys: [{ ...real.publicKey.export({ format: 'jwk' }), kid: 'k1' }] })
      : Response.json({ ok: true }),
  );
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

describe('getEditorEmail', () => {
  it('přijme platný token z hlavičky i z cookie', async () => {
    expect(await getEditorEmail(req('/', jwt(token())), env)).toBe(EMAIL);
    expect(await getEditorEmail(req('/', { Cookie: `a=1; CF_Authorization=${token()}` }), env)).toBe(EMAIL);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('nevěří samotné hlavičce s e-mailem', async () => {
    expect(await getEditorEmail(req('/', FORGED), env)).toBeNull();
  });

  it.each([
    ['cizí podpis', () => token({}, attacker.privateKey)],
    ['jiná aplikace', () => token({ aud: ['app-9'] })],
    ['jiný vydavatel', () => token({ iss: 'https://evil.example' })],
    ['prošlá platnost', () => token({ exp: now() - 3600 })],
    ['chybějící platnost', () => token({ exp: undefined })],
    ['platnost v budoucnu', () => token({ nbf: now() + 3600 })],
    ['alg none', () => token({}, real.privateKey, { alg: 'none' })],
    ['neznámý klíč', () => token({}, real.privateKey, { kid: 'k2' })],
    ['bez e-mailu', () => token({ email: undefined })],
    ['nesmysl', () => 'a.b.c'],
  ])('odmítne: %s', async (_n, make) => {
    expect(await getEditorEmail(req('/', jwt(make())), env)).toBeNull();
  });

  it('odmítne pozměněný obsah se starým podpisem', async () => {
    const [h, , s] = token().split('.');
    const forged = b64({ iss: env.ACCESS_TEAM_URL, aud: ['app-1'], email: 'x@example.com', exp: now() + 600 });
    expect(await getEditorEmail(req('/', jwt(`${h}.${forged}.${s}`)), env)).toBeNull();
  });

  it('při nedostupných klíčích odmítne', async () => {
    fetchMock.mockRejectedValue(new Error('offline'));
    expect(await getEditorEmail(req('/', jwt(token())), env)).toBeNull();
  });
});

describe('koncové body s podvrženou hlavičkou', () => {
  const post = (path: string, headers: Record<string, string>) => req(path, headers, { method: 'POST', body: '{}' });

  it.each([
    ['čtení přes CMS', cms, () => req('/api/cms/api/v3/repos/a/b', FORGED), 401],
    ['zápis přes CMS', cms, () => post('/api/cms/api/graphql', FORGED), 401],
    ['přihlášení CMS', cms, () => req('/api/cms/auth', FORGED), 401],
    ['úkolovník', transition, () => post('/api/workflow/transition', FORGED), 401],
    ['seznam hlášení', reports, () => req('/api/admin/reports', FORGED), 401],
    ['nahlášení chyby', report, () => post('/api/report-issue', FORGED), 401],
    ['našeptávač', suggest, () => post('/api/ai/suggest', FORGED), 401],
    ['stránky administrace', adminGate, () => req('/admin/', FORGED), 403],
  ])('%s odmítne', async (_n, fn, make, status) => {
    expect((await run(fn, make())).status).toBe(status);
    expect(githubCalls()).toHaveLength(0);
  });

  it('nepřihlášenému hlásí authenticated: false', async () => {
    const r = await run(cms, req('/api/cms/auth/user', FORGED));
    expect(await r.json()).toMatchObject({ authenticated: false, email: null });
  });
});

describe('přihlášený editor', () => {
  it('projde do administrace i na GitHub a token se neposílá dál', async () => {
    expect((await run(adminGate, req('/admin/', jwt(token())))).status).toBe(200);
    expect((await run(cms, req('/api/cms/api/v3/repos/a/b', jwt(token())))).status).toBe(200);
    const [url, init] = githubCalls()[0];
    expect(url).toBe('https://api.github.com/repos/a/b');
    expect(new Headers(init.headers).has('Cf-Access-Jwt-Assertion')).toBe(false);
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer pat');
  });

  it('zápis z cizí stránky neprojde', async () => {
    const h = { ...jwt(token()), Origin: 'https://evil.example' };
    const post = (p: string) => req(p, h, { method: 'POST', body: '{}' });
    expect((await run(cms, post('/api/cms/api/graphql'))).status).toBe(403);
    expect((await run(transition, post('/api/workflow/transition'))).status).toBe(403);
    expect((await run(report, post('/api/report-issue'))).status).toBe(403);
    expect(githubCalls()).toHaveLength(0);
  });

  it('parametr provider se nevkládá do skriptu', async () => {
    const r = await run(cms, req('/api/cms/auth?provider=</script><script>alert(1)', jwt(token())));
    expect(r.status).toBe(200);
    expect(await r.text()).not.toContain('alert(1)');
  });
});

it('isSameOrigin vyžaduje Origin nebo Referer ze stejné adresy', () => {
  expect(isSameOrigin(req('/', { Origin: SITE }))).toBe(true);
  expect(isSameOrigin(req('/', { Referer: `${SITE}/x` }))).toBe(true);
  expect(isSameOrigin(req('/', { Origin: 'https://evil.example', Referer: SITE }))).toBe(false);
  expect(isSameOrigin(req())).toBe(false);
});
