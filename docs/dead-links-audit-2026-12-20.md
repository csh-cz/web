# Dead-link audit — 2026-12-20

Vygenerováno skriptem `scripts/audit-dead-links.mjs` 2026-12-20T09:52:56Z.

## Souhrn

- **Skenované adresáře:** 7 (content/hodinarium-eu, content/hodinari, content/kroky, content/slovnik, content/soupis-veznich-hodin, content/kronika, content/horologie-cz)
- **Unikátních URL:** 737
- **Funkční (2xx/3xx):** 609
- **Mrtvé / nedostupné (HTTP 4xx):** 85
- **Neověřené (5xx / timeout / blokace):** 43
- **Z toho s Wayback Machine snapshotem:** 29

## Pro editora

Pro každý mrtvý odkaz níže vyberte:

- **REPLACE → Wayback** — nahradit URL za Wayback Machine snapshot (pokud existuje a obsah je zachován)
- **REPLACE → ekvivalent** — najít aktuální zdroj se stejným obsahem (např. archived → původní web v nové struktuře)
- **REMOVE** — odstranit odkaz (jeho obsah už není relevantní)

---

## Mrtvé odkazy (85 unikátních URL ve 69 souborech)

### `content/hodinari/edmund-kinsner.mdx`

- **HTTP 429** — http://web.archive.org/web/20170924202604/http://spsh.cz/
  - Pole: `body:link`
  - Kontext: …rovi jako Prokešově žákovi je [Knespl 2018](http://web.archive.org/web/20170924202604/http://spsh.cz/) (Zpravodaj SPSH 3…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinari/engelbert-seige.mdx`

- **HTTP 429** — https://web.archive.org/web/20260207035738/https://indico.fjfi.cvut.cz/event/127/contributions/2868/attachments/966/1332/Astronomicke_funkce_a_umeleckohistoricka_analyza_planetaria_P._Engelberta_Seige_1792_ve_sbirkach_Narodniho_technickeho_muzea_v_Praze.pdf
  - Pole: `fm:references[0]:url`
  - Kontext: …https://web.archive.org/web/20260207035738/https://indico.fjfi.cvut.cz/event/127…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20260207035738/https://indico.fjfi.cvut.cz/event/127/contributions/2868/
  - Pole: `body:link`
  - Kontext: …a **kovový model** (popsané v [diplomové práci L. Hrůšové, 2020](https://web.archive.org/web/20260207035738/https://indi…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinari/jan-kopriva.mdx`

- **HTTP 429** — https://web.archive.org/web/20231209024504/http://www.koprivahodinar.cz/
  - Pole: `fm:references[0]:url`
  - Kontext: …https://web.archive.org/web/20231209024504/http://www.koprivahodinar.cz/…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20231209024504/http://www.koprivahodinar.cz/
  - Pole: `fm:editorNotes[0]:text:embedded`
  - Kontext: …Stub medailon — chybí životopisná data (datum narození, vyučení,
založení dílny)…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinari/milos-flossmann.mdx`

- **HTTP 404** — https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-oprava-hodin-v-pomezi-nad-ohri.pdf
  - Pole: `fm:references[0]:url`
  - Kontext: …https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-oprav…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinari/vlasta-filler.mdx`

- **HTTP 429** — http://web.archive.org/web/20250408182125/https://www.vlastafiller.wz.cz/
  - Pole: `fm:shrnuti:embedded`
  - Kontext: …Český programátor a popularizátor slunečních hodin, autor webu [vlastafiller.wz.…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/arduino-solari.md`

- **HTTP 429** — http://web.archive.org/web/20250711210346/https://dratek.cz/arduino/832-eses-krokovy-motor-driver-pro-jednodeskove-pocitace.html
  - Pole: `body:link`
  - Kontext: … složeným z ESP8266 ESP-12F a [krokového motoru 28BYJ-48 s řadičem](http://web.archive.org/web/20250711210346/https://dr…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/astro2-ntp.md`

- **HTTP 429** — http://web.archive.org/web/20260215101033/https://thingpulse.com/
  - Pole: `body:bare`
  - Kontext: … (c) 2018 by ThingPulse Ltd., http://web.archive.org/web/20260215101033/https://thingpulse.com/). Tato knihovna poskytuj…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/ato.md`

- **HTTP 404** — http://www.faszination.ch/e_einz_e.htm
  - Pole: `body:link`
  - Kontext: … CLOCK** - Virtuální galerie [**Elektrické hodiny**](http://www.faszination.ch/e_einz_e.htm) - Virtuální galerie **Elect…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260306000003/https://faszination.ch/e_einz_e.htm (20260306000003)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/bulle.md`

- **HTTP 403** — http://www.nawcc-index.net/Articles/Smith-restore_bulle_section_01.pdf
  - Pole: `body:link`
  - Kontext: …y_time_lock_collection.htm) - [Praktický návod na opravu](http://www.nawcc-index.net/Articles/Smith-restore_bulle_sectio…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20141202212535/http://www.nawcc-index.net/Articles/Smith-restore_bulle_section_01.pdf (20141202212535)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/cas-internet2.md`

- **HTTP 429** — https://web.archive.org/web/20150920012926/http://cs.thetimenow.com/clock/
  - Pole: `body:link`
  - Kontext: …k pracovala například stránka [cs.thetimenow.com](https://web.archive.org/web/20150920012926/http://cs.thetimenow.com/cl…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://cs.thetimenow.com/clock/czech_republic/sob%c4%9bslav?t=n&amp;embed=1&amp;text=12&amp;textdate=15&amp;format=24&amp;digitalclock=30&amp;analogclock=60&amp;letter_spacing=-2&amp;bordersize=1&amp;bordercolor=BCE2F7&amp;bgcolor=EBF8FF&amp;colorloc=000000&amp;colordigital=2C8EBF&amp;colordate=000000&amp;styleloc=normal&amp;styledigital=normal&amp;styledate=normal&amp;right=0
  - Pole: `body:bare`
  - Kontext: …rchive.org/web/20150920012926/http://cs.thetimenow.com/clock/czech_republic/sob%c4%9bslav?t=n&amp;embed=1&amp;text=12&am…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/casova-pasma.md`

- **HTTP 429** — https://web.archive.org/web/20120201013404/http://www.hodiny-spel.cz/atypicka_vyroba.php
  - Pole: `body:link`
  - Kontext: …[![Hodiny „SVĚTOVÝ ČAS”, analogové v kombinaci s datumem, broušený a leštěný nerez](/img/elektrika/svetovy_cas1.jpg)](ht…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20100514052728/http://www.thisisit.ca:80/worldclock2001/
  - Pole: `body:link`
  - Kontext: …artz.jpg)Na kanadském serveru [**worldclock2001**](http://web.archive.org/web/20100514052728/http://www.thisisit.ca:80/w…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/decimalky.md`

- **HTTP 429** — https://www.answers.com/topic/french-republican-calendar
  - Pole: `fm:references[1]:url`
  - Kontext: …https://www.answers.com/topic/french-republican-calendar…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20140828162351/http://www.answers.com/topic/french-republican-calendar (20140828162351)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20130524065953/http://www.swatch.com:80/xx_en/internettime.html
  - Pole: `fm:references[2]:url`
  - Kontext: …https://web.archive.org/web/20130524065953/http://www.swatch.com:80/xx_en/intern…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20130524065953/http://www.swatch.com:80/xx_en/internettime.html
  - Pole: `body:link`
  - Kontext: …as švýcarské hodinářské firmy [**Swatch**](http://web.archive.org/web/20130524065953/http://www.swatch.com:80/xx_en/inte…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/decin-galerie.md`

- **HTTP 429** — http://web.archive.org/web/20250927014458/https://www.sestka.com/
  - Pole: `body:link`
  - Kontext: …je několik autorů. Pan Čejka ([sestka.com](http://web.archive.org/web/20250927014458/https://www.sestka.com/)) vytvořil …
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/decin-ntp.md`

- **HTTP 404** — http://www.grother.de/gps-to-dcf77-module.html
  - Pole: `body:link`
  - Kontext: …přijímače DCF můžeme použít i [konvertorem GPS-DCF dle GR projektu](http://www.grother.de/gps-to-dcf77-module.html). Výh…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260416054637/https://www.grother.de/gps-to-dcf77-module.html (20260416054637)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.gpsntp.com/
  - Pole: `body:link`
  - Kontext: … osel.cz. [cit. 2026-04-28] - [www.gpsntp.com](http://www.gpsntp.com/) — gpsntp.com. [cit. 2026-04-…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260815182759/https://gpsntp.com/ (20260815182759)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20250907175819/https://martinuvzivot.cz/konfigurace-ntp-serveru/
  - Pole: `body:link`
  - Kontext: …sntp.com. [cit. 2026-04-28] - [Konfigurace NTP serveru](https://web.archive.org/web/20250907175819/https://martinuvzivot…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20260119010907/https://forum.arduino.cc/t/ntp-time-server/192816/
  - Pole: `body:link`
  - Kontext: …obal.com. [cit. 2026-04-28] - [NTP server na bázi Arduina](http://web.archive.org/web/20260119010907/https://forum.ardui…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/download.md`

- **HTTP 429** — http://web.archive.org/web/20170627153127/http://www.giovannisoft.cz/
  - Pole: `body:link`
  - Kontext: … zvonů Big Ben v Londýně. Viz [www.giovannisoft.cz](http://web.archive.org/web/20170627153127/http://www.giovannisoft.cz…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/edgecombe.md`

- **HTTP 429** — https://web.archive.org/web/20240528072022/https://clockhistory.com/telechron/products/typea/index.html
  - Pole: `body:link`
  - Kontext: …ntent/IMG\_0083\_large.html - [Warren Type A Synchronous Electric Clock Motor](https://web.archive.org/web/2024052807202…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/elektromagneticke-segmenty.md`

- **HTTP 404** — http://www.grother.de/gps-to-dcf77-module.html
  - Pole: `body:link`
  - Kontext: …tupu s nebo bez letního času. [Stavebnici takového zařízení](http://www.grother.de/gps-to-dcf77-module.html) jsme použil…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260416054637/https://www.grother.de/gps-to-dcf77-module.html (20260416054637)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20210705205120/https://cdn.sos.sk/productdata/c0/63/d407ac85/h-715-yellow.pdf
  - Pole: `body:link`
  - Kontext: … GPS na DCF 77. ## Odkazy - [Prospekt H715](https://web.archive.org/web/20210705205120/https://cdn.sos.sk/productdata/c0…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20210302045040/https://www.soselectronic.cz/articles/no-name/displej-citelny-za-kazdych-svetelnych-podminek-916
  - Pole: `body:link`
  - Kontext: …K s.r.o.. [cit. 2026-04-28] - [Prodej](https://web.archive.org/web/20210302045040/https://www.soselectronic.cz/articles/…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/gps-sakul.md`

- **HTTP 404** — https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/
  - Pole: `body:link`
  - Kontext: …žice. Jde o hodiny popsané na [webu sakul.cz](https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/) včetně podrobné dokumentac…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20241107092319/https://sakul.cz/gps-hodiny-v2-pe2-2015/n/ (20241107092319)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 404** — https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/
  - Pole: `body:link`
  - Kontext: …akul2.jpg) Popis je čerpán z [webu autora](https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/). Autor pro základ hodin pou…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20241107092319/https://sakul.cz/gps-hodiny-v2-pe2-2015/n/ (20241107092319)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 404** — https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/
  - Pole: `body:link`
  - Kontext: … ### Odkazy - podrobný popis [gps-hodiny-v2-pe2-2015/n/](https://www.sakul.cz/gps-hodiny-v2-pe2-2015/n/) - Komponenty [f…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20241107092319/https://sakul.cz/gps-hodiny-v2-pe2-2015/n/ (20241107092319)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 404** — https://www.sakul.cz/stopky-pro-hasice-smd/n
  - Pole: `body:link`
  - Kontext: …konstrukce autora - například [stopky nejen pro hasiče](https://www.sakul.cz/stopky-pro-hasice-smd/n) - *GNSS — Wikipedi…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20241107102502/https://sakul.cz/stopky-pro-hasice-smd/n/ (20241107102502)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/inv-P104-brillie.md`

- **HTTP 429** — http://web.archive.org/web/20230929035107/https://regulateurbrillie.monsite-orange.fr/
  - Pole: `body:link`
  - Kontext: …(http://www.brillie.co.uk/) - [Stránky s fotografiemi a historií](http://web.archive.org/web/20230929035107/https://regu…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20191122123049/http://www.antiquity.in/brillie-1.html
  - Pole: `body:link`
  - Kontext: …rce9.co.uk/ecw/brillie.htm) - [O restaurování varianty se sekundovým kyvadlem](http://web.archive.org/web/20191122123049…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/kulicky.md`

- **HTTP 403** — http://www.philohome.com/kojima_clock/ball_clock.htm
  - Pole: `body:link`
  - Kontext: …jimw/ballclks.html) a ještě - [Bob Kojima's rolling ball clock](http://www.philohome.com/kojima_clock/ball_clock.htm) - …
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260414092700/https://www.philohome.com/kojima_clock/ball_clock.htm (20260414092700)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/kuriozity1.md`

- **HTTP 429** — https://web.archive.org/web/20231003224950/http://www.nixieclocks.de/english/gallery/index.php
  - Pole: `body:link`
  - Kontext: …p://www.cathodecorner.com/) - [hezké galerie digitronek](https://web.archive.org/web/20231003224950/http://www.nixiecloc…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/lenzkirch.md`

- **HTTP 403** — http://www.lenzkirchclocks.com/lenzkirch-serial-numbers.shtml
  - Pole: `body:link`
  - Kontext: …již nedostupný). Na stránkách [Lenzkirch clock](http://www.lenzkirchclocks.com/lenzkirch-serial-numbers.shtml) je ale uv…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20250622073658/http://www.lenzkirchclocks.com/lenzkirch-serial-numbers.shtml (20250622073658)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.lenzkirchclocks.com/lenzkirch-trade-symbols.shtml
  - Pole: `body:link`
  - Kontext: …2 Million** . Více o značkách [zde.](http://www.lenzkirchclocks.com/lenzkirch-trade-symbols.shtml) ![krbové hodiny Lenzk…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260414183111/http://www.lenzkirchclocks.com/lenzkirch-trade-symbols.shtml (20260414183111)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.lenzkirchclocks.com/
  - Pole: `body:link`
  - Kontext: …z2894bv3.jpg) **Odkazy:** - [**Lenzkirch clock**](http://www.lenzkirchclocks.com/)Rozsáhlé stránky **Lenzkirch …
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260810102647/https://lenzkirchclocks.com/ (20260810102647)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/mereni-casu.md`

- **HTTP 429** — http://web.archive.org/web/20090716164838/http://www.zemepis.eu:80/stranka/mereni-casu
  - Pole: `fm:references[0]:url`
  - Kontext: …http://web.archive.org/web/20090716164838/http://www.zemepis.eu:80/stranka/meren…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/muzea-cr.md`

- **HTTP 404** — http://www.muzeum-teplice.cz/historicke-hodiny/
  - Pole: `body:link`
  - Kontext: …pozice Olomouckého orloje** - [www.muzeum-teplice.cz](http://www.muzeum-teplice.cz/historicke-hodiny/) **Regionálního mu…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20250625041821/https://www.muzeum-teplice.cz/historicke-hodiny/ (20250625041821)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/muzeum-aschau-burgenland.md`

- **HTTP 429** — http://web.archive.org/web/20260214135546/https://www.uhrenstube-aschau.at/
  - Pole: `fm:references[0]:url`
  - Kontext: …http://web.archive.org/web/20260214135546/https://www.uhrenstube-aschau.at/…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/muzeum-gdansk-zegarow-wiezowych.md`

- **HTTP 403** — https://trojmiasto.tv/Muzeum-Zegarow-Wiezowych-Gdansk-22030.html
  - Pole: `fm:references[1]:url`
  - Kontext: …https://trojmiasto.tv/Muzeum-Zegarow-Wiezowych-Gdansk-22030.html…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/nocturnal.md`

- **HTTP 403** — https://www.lh-shop.cz/index.php?page=shop.product_details&product_id=3519&category_id=134&flypage=trh_flypage.tpl&option=com_virtuemart&Itemid=5&lang=cs
  - Pole: `body:link`
  - Kontext: …a se nocturnal vyrábí dodnes; [koupit lze třeba zde.](https://www.lh-shop.cz/index.php?page=shop.product_details&product…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/pichacky.md`

- **HTTP 403** — http://www.watchclocks.org/Types/19th_Century/52_Burk/52_burk.html
  - Pole: `body:link`
  - Kontext: …sche_Uhrenfabrik_B%C3%BCrk) - [Strážní hodiny Bürk](http://www.watchclocks.org/Types/19th_Century/52_Burk/52_burk.html) …
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260607194630/https://watchclocks.org/Types/19th_Century/52_Burk/52_burk.html (20260607194630)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20251115182513/https://workclocks.co.uk/index.html
  - Pole: `body:bare`
  - Kontext: …specializovaný web "píchaček" http://web.archive.org/web/20251115182513/https://workclocks.co.uk/index.html Z obsahu vyj…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/pneumatika.md`

- **HTTP 404** — https://junghansarchiv.de/uploads/1928_01_full_de1508c12e.pdf
  - Pole: `body:link`
  - Kontext: …odružné hodiny ### Odkazy - [Katalog Junghans](https://junghansarchiv.de/uploads/1928_01_full_de1508c12e.pdf) - [Histori…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/pneumatika2.md`

- **HTTP 429** — https://web.archive.org/web/20250402055629/https://www.academia.edu/35888544/Orologi_pubblici_pneumatici_a_Parigi
  - Pole: `body:link`
  - Kontext: …rál](/hodinari/petr-kral).** [Původní nezkrácená verze zde.](https://web.archive.org/web/20250402055629/https://www.acad…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/propeller-clock.md`

- **HTTP 403** — http://www.freepatentsonline.com/6856303.html
  - Pole: `body:link`
  - Kontext: …stem** - chráněn patentem USA [6856303](http://www.freepatentsonline.com/6856303.html). ![Podobně vypadající hodin…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20220118042501/https://www.freepatentsonline.com/6856303.html (20220118042501)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/rick-stanley.md`

- **HTTP 429** — http://web.archive.org/web/20170117010318/http://www.usboomers.com:80/clockothers.htm
  - Pole: `body:link`
  - Kontext: ….htm** místo ručičky vláček - [**www.usboomers.com/clockothers.htm**](http://web.archive.org/web/20170117010318/http://w…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/rimskedigi2.md`

- **HTTP 429** — http://web.archive.org/web/20250820205158/https://dratek.cz/arduino/1457-esp8266-esp-12e-ota-wemos-d1-ch340-wifi.html
  - Pole: `body:link`
  - Kontext: …1.jpg) ## Použitý HW a SW - [ESP8266 ESP-12E OTA WeMos D1 CH340 WiFi](http://web.archive.org/web/20250820205158/https://…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20250916221237/https://dratek.cz/arduino/1570-iic-i2c-display-lcd-1602-16x2-znaku-lcd-modul-modry.html
  - Pole: `body:link`
  - Kontext: …ssif založená na ESP-8266EX - [IIC I2C Display LCD 1602 16X2 Znaků LCD](http://web.archive.org/web/20250916221237/https:…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/sestka.md`

- **HTTP 429** — http://web.archive.org/web/20250927014458/https://www.sestka.com/
  - Pole: `body:link`
  - Kontext: …nou, narazili jsme na stránky [**www.sestka.com**](http://web.archive.org/web/20250927014458/https://www.sestka.com/). T…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/sitovky.md`

- **HTTP 403** — http://www.radiomuseum.org/dsp_hersteller_detail.cfm?company_id=8549
  - Pole: `body:link`
  - Kontext: … k tématu je i na stránkách **[rádiomusea](http://www.radiomuseum.org/dsp_hersteller_detail.cfm?company_id=8549)**. …
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20251109164744/https://www.radiomuseum.org/dsp_hersteller_detail.cfm?company_id=8549 (20251109164744)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/skymaster-ghost.md`

- **HTTP 403** — http://translationportal.epo.org/emtp/translate/?ACTION=abstract-retrieval&COUNTRY=GB&ENGINE=google&FORMAT=docdb&KIND=A&LOCALE=en_EP&NUMBER=673831&SRCLANG=EN&OPS=ops.epo.org/3.2&TRGLANG=cs
  - Pole: `body:link`
  - Kontext: …edia.org. [cit. 2026-04-28] - [automatický překlad](http://translationportal.epo.org/emtp/translate/?ACTION=abstract-ret…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260305182440/https://translationportal.epo.org/emtp/translate/?ACTION=abstract-retrieval&COUNTRY=GB&ENGINE=google&FORMAT=docdb&KIND=A&LOCALE=en_EP&NUMBER=673831&SRCLANG=EN&OPS=ops.epo.org/3.2&TRGLANG=cs (20260305182440)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/slunecni-filler.mdx`

- **HTTP 429** — http://web.archive.org/web/20250408182125/https://www.vlastafiller.wz.cz/
  - Pole: `body:link`
  - Kontext: …a Vlasty Fillera, autora webu [vlastafiller.wz.cz](http://web.archive.org/web/20250408182125/https://www.vlastafiller.wz…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/slunecni.mdx`

- **HTTP 429** — http://web.archive.org/web/20250408182125/https://www.vlastafiller.wz.cz/
  - Pole: `body:link`
  - Kontext: …a Vlasty Fillera, autora webu [vlastafiller.wz.cz](http://web.archive.org/web/20250408182125/https://www.vlastafiller.wz…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20250323212554/https://digilander.libero.it/orologi.solari/
  - Pole: `fm:references[4]:url`
  - Kontext: …https://web.archive.org/web/20250323212554/https://digilander.libero.it/orologi.…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.ens-lyon.fr/RELIE/Cadrans/
  - Pole: `fm:references[5]:url`
  - Kontext: …http://www.ens-lyon.fr/RELIE/Cadrans/…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260908075838/https://www.ens-lyon.fr/RELIE/Cadrans/ (20260908075838)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/svarcvaldky-18stol.md`

- **HTTP 403** — http://www.aukro.cz/
  - Pole: `body:link`
  - Kontext: …ět nádherné hodiny z aukce na [www.aukro.cz](http://www.aukro.cz/), údajně z roku 1771. Prodejc…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20261219132402/https://aukro.cz/ (20261219132402)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/svarcvaldky.md`

- **HTTP 429** — http://web.archive.org/web/20180829235111/http://dorfmuseum-guetenbach.de/de/dorfmuseum.htm
  - Pole: `fm:references[8]:url`
  - Kontext: …http://web.archive.org/web/20180829235111/http://dorfmuseum-guetenbach.de/de/dor…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.haus-der-schwarzwalduhren.de/
  - Pole: `fm:references[11]:url`
  - Kontext: …http://www.haus-der-schwarzwalduhren.de/…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260512174739/https://www.haus-der-schwarzwalduhren.de/ (20260512174739)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/synchronizace-hodin.md`

- **HTTP 429** — https://web.archive.org/web/20250907175819/https://martinuvzivot.cz/konfigurace-ntp-serveru/
  - Pole: `body:link`
  - Kontext: ….html). Popis nastavení třeba [zde](https://web.archive.org/web/20250907175819/https://martinuvzivot.cz/konfigurace-ntp-…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/tabor.mdx`

- **HTTP 429** — http://web.archive.org/web/20260309004348/https://www.impuls.cz/regiony/jihocesky-kraj/stara-radnice-tabor-krov-jan-zizka-600-let.A200821_123202_imp-jihocesky_kov/
  - Pole: `body:link`
  - Kontext: …uzeum.cz. [cit. 2026-04-28] - [Obnovení radnice v Táboře](http://web.archive.org/web/20260309004348/https://www.impuls.c…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/hodinarium-eu/vezni-muzejicko-evropa.md`

- **HTTP 429** — http://web.archive.org/web/20260214135546/https://www.uhrenstube-aschau.at/
  - Pole: `body:link`
  - Kontext: …nika s dálkovým řízením. ### [Uhrenstube Aschau im Burgenland](http://web.archive.org/web/20260214135546/https://www.uhr…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — http://www.technicalmuseum.cz/
  - Pole: `body:link`
  - Kontext: …ik věžních strojů vystavuje i [Technické muzeum v Brně](http://www.technicalmuseum.cz/). Nejvíce zvonů v České repub…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20251123142632/https://www.technicalmuseum.cz/ (20251123142632)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20260317054855/https://www.jindrisskavez.cz/index.php/cs/
  - Pole: `body:link`
  - Kontext: …stupu. Několik příkladů. ### [Přestavba Jindřišské věže - Praha](http://web.archive.org/web/20260317054855/https://www.j…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — http://web.archive.org/web/20260317054855/https://www.jindrisskavez.cz/index.php/cs/
  - Pole: `body:link`
  - Kontext: …součástí projektu je web věže [www.jindrisskavez.cz](http://web.archive.org/web/20260317054855/https://www.jindrisskavez…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20180927230843/http://www.mojeurlopy.pl/gdansk/atrakcje-turystyczne/1906
  - Pole: `body:link`
  - Kontext: …prezentaci. Nalezené odkazy: [www.mojeurlopy.pl/gdansk/atrakcje-turystyczne/1906](https://web.archive.org/web/2018092723…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://trojmiasto.tv/Muzeum-Zegarow-Wiezowych-5893.html
  - Pole: `body:link`
  - Kontext: …sk/atrakcje-turystyczne/1906) [trojmiasto.tv/Muzeum-Zegarow-Wiezowych-5893.html](https://trojmiasto.tv/Muzeum-Zegarow-Wi…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20191023035203/https://trojmiasto.tv/Muzeum-Zegarow-Wiezowych-5893.html (20191023035203)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/kronika/akvizice-2015-2025.md`

- **HTTP 429** — http://web.archive.org/web/20160327202644/https://dominanty.cz/pamatky-velka-chmelistna.php
  - Pole: `body:link`
  - Kontext: … Chmelišná se nachází gotický [kostel sv. Bartoloměje ze 14. století, přestavěný pozdně barokně r. 1774](http://web.arch…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/kronika/decin-aktual0.md`

- **HTTP 429** — https://web.archive.org/web/20151009214629/http://www.novinky.cz/cestovani/tipy-na-vylety/380344-decinska-expozice-ukaze-jak-nasi-predkove-merili-cas.html
  - Pole: `body:link`
  - Kontext: …decin.cz. [cit. 2026-04-28] - [Děčínská expozice ukáže, jak naši předkové měřili čas](https://web.archive.org/web/201510…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 429** — https://web.archive.org/web/20151221142525/http://www.novinky.cz:80/cestovani/tipy-na-vylety/385676-decinsky-zamek-vystavuje-mechanicke-hodiny-nechybi-ani-bizarni-kousky.html
  - Pole: `body:link`
  - Kontext: …o.rvp.cz. [cit. 2026-04-28] - [Novinky od ČTK](https://web.archive.org/web/20151221142525/http://www.novinky.cz:80/cesto…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/kronika/ohlednuti2011.md`

- **HTTP 404** — http://www.webarchiv.cz/
  - Pole: `body:link`
  - Kontext: …nfo)) do archivu českých webů [WebArchiv](http://www.webarchiv.cz/). Cituji-li z propozic ".. bu…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20260821090913/https://webarchiv.cz/ (20260821090913)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/kronika/vezni-muzejicko.md`

- **HTTP 403** — http://theclockworks.org/
  - Pole: `body:link`
  - Kontext: …iDNES.cz. [cit. 2026-04-28] - [The Clockworks – Museum | Workshop](http://theclockworks.org/) — theclockworks.org. [cit.…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20261204140106/https://theclockworks.org/ (20261204140106)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/slovnik/ciselnik.md`

- **HTTP 404** — https://www.hautehorlogerie.org/zh/watches-and-culture/watchmaking-knowledge/encyclopedia/roman-numeral-iiii-on-dials
  - Pole: `body:autolink`
  - Kontext: …a typografické důvody. > URL: <https://www.hautehorlogerie.org/zh/watches-and-culture/watchmaking-knowledge/encyclopedia…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1700-pomezi-nad-ohri-jakub-vetsi.mdx`

- **HTTP 404** — https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-oprava-hodin-v-pomezi-nad-ohri.pdf
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-oprav…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 404** — https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-oprava-hodin-v-pomezi-nad-ohri.pdf
  - Pole: `body:link`
  - Kontext: …expozici). PDF skenu článku: [propamatky.cz](https://www.propamatky.cz/katalog-sluzeb/subjekty/dokumenty/cl_1283_clanek-…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1753-pecka-sv-bartolomej.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1220477
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1220477…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1767-borotin-zamek.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=349596
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=349596…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=349596
  - Pole: `body:link`
  - Kontext: …čení stavby zámku. Detail viz [stavebně historický průzkum NPÚ](https://iispp.npu.cz/mis_public/documentDetail.htm?id=34…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1788-markvartice-prokes.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1281585
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1281585…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1791-dobris-landesberger-f.mdx`

- **HTTP 429** — http://web.archive.org/web/20230311150443/http://www.veznihodiny.cz/
  - Pole: `body:link`
  - Kontext: … z 27. července 2009 (atelier [veznihodiny.cz](http://web.archive.org/web/20230311150443/http://www.veznihodiny.cz/), Sa…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1836-blovice-radnice-wollmann.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=746231
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=746231…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1882-trebovice-ve-slezsku-kostel.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=727746
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=727746…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128141839/https://iispp.npu.cz/mis_public/documentDetail.htm?id=727746 (20210128141839)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=727746
  - Pole: `body:link`
  - Kontext: …prostřed hřbitova. Detail viz [rozhodnutí Ministerstva kultury (NPÚ MIS 727746)](https://iispp.npu.cz/mis_public/documen…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128141839/https://iispp.npu.cz/mis_public/documentDetail.htm?id=727746 (20210128141839)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1888-kraslice-radnice.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737614
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737614…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737614
  - Pole: `body:link`
  - Kontext: …lezeny jen zbytky. Detail viz [návrh NPÚ na prohlášení za kulturní památku](https://iispp.npu.cz/mis_public/documentDeta…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1893-domazlice-hainz.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128035014/https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106 (20210128035014)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106
  - Pole: `body:link`
  - Kontext: …MK ČR 15. 6. 2017; detail viz [rozhodnutí v NPÚ MIS](https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106) a pu…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128035014/https://iispp.npu.cz/mis_public/documentDetail.htm?id=1292106 (20210128035014)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1898-hradesice-krecmer.mdx`

- **HTTP 429** — http://web.archive.org/web/20230311150443/http://www.veznihodiny.cz/
  - Pole: `body:link`
  - Kontext: …skala) z 18. 6. 2019 (atelier [veznihodiny.cz](http://web.archive.org/web/20230311150443/http://www.veznihodiny.cz/), Sa…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1901-hradek-nad-nisou-chram-pokoje.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1454971
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1454971…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1454971
  - Pole: `body:link`
  - Kontext: …původního vzoru**. Detail viz [návrh NPÚ na prohlášení za kulturní památku](https://iispp.npu.cz/mis_public/documentDeta…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1903-krnov-evangelicky-kostel.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1694802
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1694802…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1694802
  - Pole: `body:link`
  - Kontext: …Gebrüder Rieger**. Detail viz [návrh NPÚ na prohlášení za kulturní památku](https://iispp.npu.cz/mis_public/documentDeta…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1913-bilovice-nad-svitavou-cyril-metodej.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1938708
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1938708…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/1935-velenice-svata-anezka.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1386677
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1386677…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128114345/https://iispp.npu.cz/mis_public/documentDetail.htm?id=1386677 (20210128114345)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1386677
  - Pole: `body:link`
  - Kontext: …ým Anežce České**. Detail viz [návrh NPÚ na prohlášení za kulturní památku](https://iispp.npu.cz/mis_public/documentDeta…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128114345/https://iispp.npu.cz/mis_public/documentDetail.htm?id=1386677 (20210128114345)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/kristianov-liberec-zakladni-skola.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737276
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737276…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1737276
  - Pole: `body:link`
  - Kontext: … autorské moderny. Detail viz [rozhodnutí Ministerstva kultury (NPÚ MIS 1737276)](https://iispp.npu.cz/mis_public/docume…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/maly-rohozec-prokes-orloj-model.mdx`

- **HTTP 403** — http://www.reserv-a-rt.de
  - Pole: `fm:foto[0]:credit:embedded`
  - Kontext: …Foto Hans Peter Schaefer, http://www.reserv-a-rt.de (Wikimedia Commons). Licence…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20250805121834/https://reserv-a-rt.de/ (20250805121834)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/nedatovano-decin-rozbelesy-sv-vaclav.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=432624
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=432624…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/nedatovano-lidman-narozeni-pm.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=163717
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=163717…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/nedatovano-lounovice-pod-blanikem-kostel.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=378357
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=378357…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20250122002651/https://iispp.npu.cz/mis_public/documentDetail.htm?id=378357 (20250122002651)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/nedatovano-nepomysl-sv-mikulas.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=432812
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=432812…
  - 📦 **Wayback Machine snapshot:** http://web.archive.org/web/20210128211344/https://iispp.npu.cz/mis_public/documentDetail.htm?id=432812 (20210128211344)
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

### `content/soupis-veznich-hodin/skala-realizace-jicin-svaty-ignac.mdx`

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1271963
  - Pole: `fm:prameny[0]:url`
  - Kontext: …https://iispp.npu.cz/mis_public/documentDetail.htm?id=1271963…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_

- **HTTP 403** — https://iispp.npu.cz/mis_public/documentDetail.htm?id=1271963
  - Pole: `body:link`
  - Kontext: …ní popis konstrukce vychází z [návrhu NPÚ na prohlášení strojů za kulturní památku](https://iispp.npu.cz/mis_public/docu…
  - ⚠ Žádný Wayback snapshot nenalezen — kandidát na REMOVE
  - Rozhodnutí: _REPLACE / REMOVE — doplň_


---

## Neověřené (5xx / timeout / blokace, 43)

Tyto URL nešly automaticky ověřit:

- **status 0** — network error / timeout / blokace bota
- **5xx** — server-side problém (přetížení, anti-bot challenge, vyžaduje session/JS)

Často jsou **živé** — ověřit ručně v prohlížeči, NEoznačovat automaticky markerem.

- http://decimaltime.hynes.net/times.html _(fetch failed)_
- http://digifolio.rvp.cz/user/view.php?id=1411 _(fetch failed)_
- http://saluspopulae.co.uk/synclock/content/IMG\_0083\_large.html _(fetch failed)_
- http://w8bh.net/ _(timeout)_
- http://www.dartmouth.edu/~library/Library_Bulletin/Nov1992/LB-N92-King.html _(fetch failed)_
- http://www.decimaltime.hynes.net/ _(fetch failed)_
- http://www.fler.cz/blog/37556 _(HTTP 503)_
- http://www.fler.cz/chochojana _(HTTP 503)_
- http://www.hibrno.cz/ _(fetch failed)_
- http://www.lhainz.cz/ _(fetch failed)_
- http://www.marcdatabase.com/~lemur/dm-gitton.html _(timeout)_
- http://www.turmtechnik.com/zabreh/seite2.html _(HTTP 503)_
- http://www.turmtechnik.com/zabreh/zabreh/ _(HTTP 503)_
- http://www.wooden-clockworks.com/ _(fetch failed)_
- https://christies.com/en/lot/lot-4973414 _(timeout)_
- https://dml.cz/bitstream/handle/10338.dmlcz/138777/PokrokyMFA_25-1980-3_4.pdf _(fetch failed)_
- https://lhainz.cz/ _(fetch failed)_
- https://lhainz.cz/o-nas/ _(fetch failed)_
- https://microsemi.com/product-directory/embedded-clocks-frequency-references/5570-miniature-atomic-clock-mac-sa5x _(timeout)_
- https://perso.orange.fr/cadrans.solaires/cadrans/Cadran-clepsydre.html _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik/8ROm6uZ _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik/dZMw6zA _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik/fxJa0xd _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik/gAqVckk _(fetch failed)_
- https://rrkp.mkcr.cz/rejstrik/Xq4WXxa _(fetch failed)_
- https://static.bodet-time.com/images/stories/Pdfs/EN/Manuals/Distribution/606547D%20NTP%20AFNOR%20interface%20instructions.pdf _(fetch failed)_
- https://web.archive.org/web/20130618212643/http://uv201.com:80/Clock_Pages/mystery_clocks.htm _(fetch failed)_
- https://web.archive.org/web/20250612154618/https://www.astroama.com/ _(fetch failed)_
- https://www.cdsh.cz/ _(fetch failed)_
- https://www.digitalniknihovna.cz/mlp/view/uuid:519cd830-14af-11df-ac1d-0030487be43a _(fetch failed)_
- https://www.digitalniknihovna.cz/nkp/uuid/uuid:b4e9a040-435d-11dd-b505-00145e5790ea _(fetch failed)_
- https://www.e-sbirka.cz/sb/2000/227 _(fetch failed)_
- https://www.e-sbirka.cz/sb/2004/496 _(fetch failed)_
- https://www.e-sbirka.cz/sb/2016/297 _(fetch failed)_
- https://www.fachkreis-turmuhren.de/ _(fetch failed)_
- https://www.hodinarstvi-marek.cz/ _(fetch failed)_
- https://www.hodinarstvi-marek.cz/cs/27-hodinove-stroje-jana-janaty-z-podebrad _(fetch failed)_
- https://www.hojsova-straz.cz _(fetch failed)_
- https://www.jiskra-benesov.cz/clanek/proc-lenka-filipova-nabidla-pomoc-nezvonicim-zvonum-a-vezni-hodiny-zase-obijeji-cas-7976 _(timeout)_
- https://www.museodellorologeria.com/ _(fetch failed)_
- https://www.orloje.eu/sekce/prostejovsky-orloj/ _(fetch failed)_
- https://www.veznihodiny.cz/ _(fetch failed)_