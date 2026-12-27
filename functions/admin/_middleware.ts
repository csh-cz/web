/**
 * Druhá pojistka před /admin/*: i kdyby adresu nepokrýval Cloudflare Access
 * (adresy jednotlivých nasazení, nová doména), bez ověřeného přihlášení se
 * administrace neotevře.
 */
import { getEditorEmail, type AccessEnv } from '../_shared/access';

export const onRequest: PagesFunction<AccessEnv> = async ({ request, env, next }) => {
  if (await getEditorEmail(request, env)) return next();
  return new Response(
    '<!doctype html><html lang="cs"><meta charset="utf-8"><meta name="robots" content="noindex">' +
      '<title>Přihlášení je nutné</title><body style="font-family:sans-serif;padding:2rem">' +
      '<h1>Přihlášení je nutné</h1><p>Administrace je dostupná jen přihlášeným editorům ' +
      'na hlavní adrese webu.</p></body></html>',
    {
      status: 403,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    },
  );
};
