---
title: "Kvalifikované časové razítko - Time Stamp"
author: "Petr Král"
slug: "razitka"
category: "zajimavosti"
imageCredit: "Archiv Petra Krále (hodinarium.eu)"
originalUrl: "https://hodinarium.eu/razitka.htm"
lastModified: "2026-12-28"
sourceCharset: "windows-1250"
scrapedAt: "2026-04-27T17:37:09.302Z"
tldr: 'Princip kvalifikovaného elektronického časového razítka podle zákona č. 297/2016 Sb. a nařízení eIDAS — hash dokumentu podepsaný TSA — a historická paralela mechanických razítek z vrátnice.'
references:
  - title: "Zákon č. 297/2016 Sb., o službách vytvářejících důvěru pro elektronické transakce"
    url: "https://www.e-sbirka.cz/sb/2016/297"
    type: odkaz
    note: "Česká úprava elektronického podpisu a kvalifikovaných časových razítek."
  - title: "Nařízení EU č. 910/2014 (eIDAS)"
    url: "https://eur-lex.europa.eu/eli/reg/2014/910/oj"
    type: odkaz
    note: "Evropské nařízení o elektronické identifikaci a službách vytvářejících důvěru, které zákon 297/2016 Sb. implementuje."
  - title: "Elektronické časové razítko, doplněk elektronického podpisu"
    url: "https://interval.cz/clanky/elektronicke-casove-razitko-doplnek-elektronickeho-podpisu/"
    type: clanek
---
Časové razítko je doplňkový soubor, který pro daný elektronický dokument osvědčuje jeho existenci v určitém čase. Používá se v elektronických podatelnách, při datování smluv, elektronických faktur, archivních dokumentů a dalších digitálních písemností. **Kvalifikované elektronické časové razítko** vydávají **kvalifikovaní poskytovatelé služeb vytvářejících důvěru**, kterým tento status uděluje Digitální a informační agentura. Pravidla pro vydávání i pro důvěryhodnost razítek jsou v České republice upravena **zákonem č. 297/2016 Sb. o službách vytvářejících důvěru pro elektronické transakce**, který implementuje evropské nařízení **eIDAS** (nařízení EU č. 910/2014). Razítko se nejčastěji používá společně s elektronickým podpisem.[^historie]

Zdálo by se, že okamžik vzniku či změny nějakého dokumentu dostatečně určují údaje o datu a času vedené operačním systémem. Ty však určují, kdy byl soubor pravděpodobně naposledy změněn na daném médiu a odvozují se od informací operačního systému počítače, které lze často uživatelsky změnit. Uváděné údaje lze velmi jednoduše pozměnit, takže valnou vypovídací hodnotu nemají. Proto musí být použita externí autorita.

Princip celého procesu vydání časové značky je relativně jednoduchý. Je založen na výpočtu "otisku dat" speciálním klientským softwarem. "Otisk dat" lze vzdáleně přirovnat k výpočtu kontrolního součtu, jen způsob výpočtu je poněkud sofistikovanější. Používá se některý hash algoritmus, proto i výsledek se často označuje jako HASH.

HASH příslušející k dokumentu je doplněn dalšími údaji do formy žádosti o vydání časové značky, která je následně odeslána autoritě časové značky. Tam je žádost zpracována tak, že k dodanému HASHi je přidán přesný časový údaj a celý tento „balíček“ je elektronicky podepsán privátním klíčem autority časové značky. Tím je zajištěna důvěryhodnost časového údaje. Takto vytvořené časové razítko je doručeno žadateli. Pokud bude do souboru, který je časovým razítkem označen, následně proveden jakýkoliv zásah, změní se také jeho HASH, který již nebude odpovídat původnímu, a časové razítko bude neplatné.

Jednoduchý příklad razítka pro zvolený dokument *smlouva.doc*. Pro tento dokument byl programem **AEC TS Client** spočítán HASH a po Internetu vyžádáno časové razítko. Přijatá podepsaná časová značka je uložena jako soubor *smlouva.doc.TST*. Přípona TST znamená soubor typu **Time Stamp Token Files.** Soubor je binární, po dekódování vypadá přibližně takto:

| Položka | Hodnota |
|---|---|
| check signature | passed |
| GMT | 15.1.2007 11:22:23 |
| hash algorithm | SHA-1 |
| HASH | `6665638e6bf114d06ebb00a2ccd8026ea514a153` |
| serial number | `06a1613137cdc5d07280` |
| policy | `1.3.6.1.4.1.4020.1.2.2.1` |

Z tabulky je vidět, jaké údaje razítko obsahuje. Programem AEC TS Client lze zpětně ověřit, zda časová značka v souboru *smlouva.doc.TST* stále platí pro soubor *smlouva.doc*.

## Časová razítka — historická paralela

![Razítko — pohled 1](/img/razitko2.jpg) ![Razítko — pohled 2](/img/razitko1.jpg)

Časová razítka u elektronických souborů jsou věc poměrně nová. Jsou to jakási razítka virtuální. Přesto se Virtuální muzeum zajímá spíše o historická reálná razítka. I v minulosti bylo nutné osvědčit nějaký čas.

Nejznámější značkovací hodiny byly **hodiny docházkové - píchačky**.

Podobnou funkci měly **strážní hodiny**, kde byl do papírového kotoučku "děrován" kód klíče, uloženého na určitém místě. Papírový kotouček byl otáčen hodinovým strojem. Tím bylo osvědčeno, kdy a kde se strážný s hodinami vyskytoval.

Na obrázcích je ukázáno **časové razítko**, které asi nejlépe odpovídá názvu stránky. Bylo používáno na vrátnici nejmenovaného podniku k označování zboží i písemností vrátnicí procházejících. Později sloužilo jako svérázné těžítko, až se dostalo do soukromé sbírky.

Podobné razítko v Hodináriu Děčín vystavujeme trochu neuctivě na výstavce Nonsens 2015.

[^historie]: Článek byl v roce 2026 aktualizován podle současné legislativy. Původní verze vycházela ze [zákona č. 227/2000 Sb. o elektronickém podpisu](https://www.e-sbirka.cz/sb/2000/227) a navazující [vyhlášky č. 496/2004 Sb. o elektronických podatelnách](https://www.e-sbirka.cz/sb/2004/496); vyhláška byla zrušena k 1. 7. 2012, zákon byl k 19. 9. 2016 nahrazen zákonem č. 297/2016 Sb. (implementace nařízení eIDAS).
