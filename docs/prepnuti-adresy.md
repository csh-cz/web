# Přepnutí webů na ostré adresy

Stav: **připraveno, nepřepnuto** (prosinec 2026). Weby běží na dočasných adresách
a neindexují se. Přepnutí je na rozhodnutí Davida.

| Web | Dočasná adresa | Ostrá adresa |
|---|---|---|
| Hodinárium | hodinarium-eu.pages.dev | hodinarium.eu |
| Spolek | horologie-cz.pages.dev | horologie.cz |
| Fotky (R2 `csh-imgvariants`) | pub-….r2.dev | foto.hodinarium.eu (návrh) |

## Jak to funguje

- `web-adresy.json` je jediné místo, kde se adresa přepíná. Každý web má vlastní
  `prepnuto: true/false`, takže se dají přepínat postupně.
- `packages/web-adresy` na konci sestavení nahradí dočasné adresy ostrými ve všech
  stránkách, sitemapě, RSS, administraci i přesměrováních. Zdrojáky a články se nemění.
- Přepnutý web se začne indexovat (zmizí `noindex`, `robots.txt` ho povolí).
  Rozpracované a redakční stránky zůstávají mimo vyhledávače.
- Dočasná adresa zůstane neindexovaná i potom (`_headers`).
- Staré adresy `hodinarium.eu/*.htm` a `*.php` mají přesměrování v
  `apps/hodinarium-eu/public/_redirects`.
  Na horologie.cz žádný starý web není, tam se nic nepřesměrovává.

Zkouška nanečisto (nic nenasazuje):

```bash
WEB_PREPNUTO=hodinarium,horologie,fotky pnpm --filter hodinarium-eu exec astro build --outDir /tmp/zkouska
```

## Postup

Pořadí je důležité: dokud nefunguje doména, nepřepínat `web-adresy.json`.

1. **Záloha starého webu** (Wedos) včetně `/download/`. Po přepnutí
   DNS přestane být na hodinarium.eu dostupný.
2. **DNS.** Hodinárium je u Wedosu, spolek u Forpsi. Pro doménu bez `www` musí
   zónu spravovat Cloudflare. Před změnou NS přenést všechny záznamy, hlavně **MX**
   (na obou doménách je nastavená pošta), a zkontrolovat případné SPF/DKIM a subdomény.
   Hlavička HSTS s `includeSubDomains` (`_headers`) bude platit i pro subdomény
   hodinarium.eu, všechny proto musí umět HTTPS.
3. **Cloudflare Pages** → projekt → Custom domains: přidat doménu i `www`.
   `www` přesměrovat na adresu bez `www` (Redirect Rule).
4. **Přihlášení do administrace** (jen Hodinárium): v Cloudflare Access přidat aplikaci
   pro novou doménu na stejné cesty jako dnes a její AUD doplnit do proměnné `ACCESS_AUD`
   v Pages **vedle** dosavadní hodnoty, oddělené čárkou. Vyplněná proměnná nahrazuje
   výchozí hodnotu v kódu, proto v ní musí být obě AUD.
5. **Turnstile** (formulář hlášení chyb): přidat nové domény mezi povolené hostname.
6. **Fotky:** v R2 u bucketu připojit vlastní doménu a ověřit jednu fotku. Pokud se bude
   jmenovat jinak než `foto.hodinarium.eu`, upravit `web-adresy.json`.
7. V `web-adresy.json` nastavit `prepnuto: true`, commit, push.
8. **Kontrola:** úvodní stránka, `/robots.txt`, `/sitemap-index.xml`, stará adresa
   (např. `/zidovske.htm`), přihlášení a uložení v `/admin/`, fotky.
9. **Search Console:** ověřit domény a odeslat sitemapy.

Návrat: `prepnuto: false`, commit, push (DNS se vrací zvlášť u registrátora).

## Rozhodnuto

- **`/paichl/`** (kopie webu J. Paichla) se nepřenáší (David, 2026-12-27). Staré adresy
  skončí na stránce 404.

## Co zbývá rozhodnout

- **`hmonitor.php`** (monitor expozice s heslem) se přesměruje na www.orloj.eu,
  kde stejná adresa odpovídá.
- Soubory ze starého webu, které na novém nejsou: `CoJeCas.pdf`, `EMdiplomka.pdf`,
  `TrenkleCatalog.pdf`, `ADHTpopis_zapojeni.doc`, `Rimske_digi-210919a.zip`,
  `MovaviClips_rimskedigi.mp4`, `metronom_v1_0.exe`, `pckukacky_setup.exe`.
- Přímé odkazy z cizích webů na staré obrázky (`/img/…`) se nepřesměrovávají.
