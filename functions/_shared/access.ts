/**
 * Ověření identity editora z Cloudflare Access.
 *
 * Hlavičce `Cf-Access-Authenticated-User-Email` NELZE věřit: na adresách, které
 * Access nepokrývá (adresy jednotlivých nasazení, nově přidaná doména), ji může
 * poslat kdokoli. Identitu proto bereme výhradně z podepsaného tokenu
 * (`Cf-Access-Jwt-Assertion`, u cest mimo Access z cookie `CF_Authorization`)
 * a ověřujeme podpis, vydavatele, aplikaci (AUD) i platnost.
 *
 * Nová doména / nová Access aplikace: přidat její AUD do proměnné `ACCESS_AUD`
 * (čárkami oddělený seznam). Neznámé AUD = nepřihlášen.
 *
 * https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
 */

export interface AccessEnv {
  /** Adresa týmu Cloudflare Access bez koncového lomítka. */
  ACCESS_TEAM_URL?: string;
  /** AUD povolených Access aplikací oddělené čárkou. */
  ACCESS_AUD?: string;
}

const DEFAULT_TEAM_URL = 'https://csh-cz.cloudflareaccess.com';
// Aplikace pro hodinarium-eu.pages.dev. AUD není tajný (je v přihlašovací adrese).
const DEFAULT_AUD = '5f904086bee3317513e95dc4b58fb4f56b7ae808dbfd2e2eec5ffc7494e3ed6e';

const KEYS_TTL_MS = 60 * 60 * 1000;
/** Nejkratší odstup načtení klíčů, aby podvržené tokeny nevyvolávaly dotazy. */
const KEYS_MIN_REFRESH_MS = 60 * 1000;
const CLOCK_SKEW_S = 60;

type Jwk = JsonWebKey & { kid?: string };
const keyCache = new Map<string, { keys: Jwk[]; fetchedAt: number }>();

function base64UrlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function decodeJson(part: string): Record<string, unknown> {
  return JSON.parse(new TextDecoder().decode(base64UrlToBytes(part))) as Record<string, unknown>;
}

async function findKey(teamUrl: string, kid: string): Promise<Jwk | null> {
  const cached = keyCache.get(teamUrl);
  const age = cached ? Date.now() - cached.fetchedAt : Infinity;
  const hit = cached?.keys.find((k) => k.kid === kid);
  if (hit && age < KEYS_TTL_MS) return hit;
  if (cached && age < KEYS_MIN_REFRESH_MS) return null;

  const r = await fetch(`${teamUrl}/cdn-cgi/access/certs`);
  if (!r.ok) return null;
  const { keys } = (await r.json()) as { keys?: Jwk[] };
  if (!Array.isArray(keys)) return null;
  keyCache.set(teamUrl, { keys, fetchedAt: Date.now() });
  return keys.find((k) => k.kid === kid) ?? null;
}

function getToken(req: Request): string | null {
  const header = req.headers.get('Cf-Access-Jwt-Assertion');
  if (header) return header;
  const m = (req.headers.get('Cookie') ?? '').match(/(?:^|;\s*)CF_Authorization=([^;]+)/);
  return m ? m[1] : null;
}

/** E-mail přihlášeného editora, nebo null. Každá nejistota = null. */
export async function getEditorEmail(req: Request, env: AccessEnv): Promise<string | null> {
  const token = getToken(req);
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const header = decodeJson(parts[0]);
    if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null;

    const teamUrl = (env.ACCESS_TEAM_URL || DEFAULT_TEAM_URL).replace(/\/+$/, '');
    const jwk = await findKey(teamUrl, header.kid);
    if (!jwk) return null;

    const algorithm = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
    const key = await crypto.subtle.importKey(
      'jwk',
      { kty: jwk.kty, n: jwk.n, e: jwk.e },
      algorithm,
      false,
      ['verify'],
    );
    const valid = await crypto.subtle.verify(
      algorithm.name,
      key,
      base64UrlToBytes(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
    if (!valid) return null;

    const claims = decodeJson(parts[1]);
    const now = Date.now() / 1000;
    if (claims.iss !== teamUrl) return null;
    if (typeof claims.exp !== 'number' || claims.exp < now - CLOCK_SKEW_S) return null;
    if (typeof claims.nbf === 'number' && claims.nbf > now + CLOCK_SKEW_S) return null;

    const allowed = (env.ACCESS_AUD || DEFAULT_AUD).split(',').map((a) => a.trim()).filter(Boolean);
    const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!aud.some((a) => typeof a === 'string' && allowed.includes(a))) return null;

    return typeof claims.email === 'string' && claims.email ? claims.email : null;
  } catch {
    return null;
  }
}

/**
 * True, pokud zápisový požadavek přišel z našeho webu (Origin, případně Referer).
 * Přihlášení se přenáší i cookie, takže bez toho by šel požadavek podstrčit
 * z cizí stránky otevřené v prohlížeči editora.
 */
export function isSameOrigin(req: Request): boolean {
  const source = req.headers.get('Origin') ?? req.headers.get('Referer');
  if (!source) return false;
  try {
    return new URL(source).host === new URL(req.url).host;
  } catch {
    return false;
  }
}
