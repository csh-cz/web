---
title: popud
slug: popud
conceptId: HORO-ESCAPEMENT-003
kategorie: mechanika
varianty:
  - term: popud
    status: preferred
    doloženo: 'Martínek–Řehoř 1964, s. 40 („popud“, „popudná plocha“); Hajn 1953'
  - term: impuls
    status: admitted
    note: 'Mezinárodní termín (z lat. *impulsus*), v cs textu rovnocenný. Doložen už Špatným 1882 v trojici „popud, podnět, impuls“.'
    doloženo: 'Špatný 1882 (heslo Impuls)'
  - term: podnět
    status: archaic
    note: 'Doložené české synonymum z 19. století (Špatný 1882: „Impuls m. = popud, podnět, impuls“). Dnes mimo hodinářský úzus.'
    doloženo: 'Špatný 1882 (heslo Impuls)'
  - term: zdvih
    status: erroneous
    note: 'Strojírenský termín (stroke / lift) — v hodinářské literatuře se pro fázi krokového ústrojí NEUŽÍVÁ. Sladkovský 1947, Hajn 1953, Martínek–Řehoř 1964 znají jen „popud“. Připouští se výjimečně v sousloví „úhel zdvihu“ jako synonymum k „úhlu popudu“.'
prekladyDe:
  - term: Impuls
    genus: m
    zdroj: 'Berner, *Illustriertes Fachlexikon der Uhrmacherei* (heslo „impulse“) — primární'
  - term: Antrieb
    genus: m
    zdroj: "Dietzschold 1905 — obecnější termín (drive), Berner preferuje Impuls"
  - term: Hub
    genus: m
    zdroj: 'Martínek–Řehoř 1968 („Hubwinkel“ = úhel popudu); pro samostatný popud Berner uvádí Impuls'
prekladyEn:
  - term: impulse
    zdroj: 'Berner, *Illustrated Professional Dictionary of Horology* (heslo „impulse n.“) — primární; Saunier 1887'
prekladyFr:
  - term: impulsion
    genus: f
    zdroj: 'Berner, *Dictionnaire professionnel illustré de l''horlogerie* (heslo „impulsion“) — primární; doloženo už Berthoud 1802'
  - term: levée
    genus: f
    zdroj: 'Gros 1913, *Échappements d''horloges et de montres* — užíváno hlavně v sousloví „angle de levée“ (úhel popudu)'
definice: "Druhá fáze cyklu krokového ústrojí: zub krokového kola klouže po šikmé (popudné) ploše palety a předává energii ze soukolí na oscilátor (kyvadlo nebo setrvačku). Trvá od konce záchytu do okamžiku, kdy zub paletu opustí."
pribuzne:
  - zachyt
  - odpad
  - krok
  - paleta
  - krokove-kolo
  - uhel-zdvihu
references:
  - key: martinek-rehor-1964
    bibKey: martinekZakladyHodinarstvi1964
    title: "Základy hodinářství"
    citace: "Krokové kolo je v klidu až do bodu 3, kdy se začne pootáčet zub a krokového kola klouže po šikmé ploše palety (tzv. popudné ploše) a uděluje kyvadlu popud, který trvá až do bodu 4."
    pages: "40"
    zoteroKey: LXZWE6KE
  - key: berthoud-1802
    bibKey: berthoudHistoireMesureTemps1802
    title: "Histoire de la mesure du temps par les horloges"
    citace: "Les échappemens à repos sont ceux dans lesquels la dent de la roue, s'échappant de dessus la palette ou lévier d'impulsion, tombe sur un plan circulaire…"
    zoteroKey: "8VEUFG6S"
  - key: berner
    title: "Illustrated Professional Dictionary of Horology / Dictionnaire professionnel illustré de l'horlogerie / Illustriertes Fachlexikon der Uhrmacherei"
    citace: "impulse n. impulsion n. f. Impuls m. — Thrust exerted by a moving body on a stationary body causing the latter to move. In a lever escapement, the impulse is the action of the escape wheel tooth (impulse face a) on the pallet (impulse face b)."
    note: "Federation of the Swiss Watch Industry (FH). Online: https://dictionary.fhs.swiss (heslo ID 1836)."
---

## Výklad

**Popud** je druhá ze tří fází cyklu krokového ústrojí ([záchyt](/slovnik/zachyt) → popud → [odpad](/slovnik/odpad)). Je to **jediný okamžik, ve kterém soukolí předává energii oscilátoru** — během záchytu i odpadu je kolo a kotva mechanicky odděleny, popud je tedy „srdcem“ každého kroku.

Zub [krokového kola](/slovnik/krokove-kolo) klouže po šikmé **popudné ploše** [palety](/slovnik/paleta) a tlačí ji do strany. Sklon popudné plochy (úhel zdvihu) určuje **velikost předané energie** vs. **délku trvání popudu**: strmější plocha → kratší silnější popud, mírnější → delší slabší. U Grahamova kroku je úhel popudu typicky **2°–3°** na paletě (Headrick 1997).

### Geometrie popudu (Berner)

Berner kvantifikuje hodnoty pro **švýcarský páčkový krok** (Swiss lever):
- **Úhel popudu** (impulse angle α) — úhel páky mezi prvním a posledním kontaktem zubu s popudnou plochou — **8° až 10°**.
- **Úhel zdvihu setrvačky** (angle of lift of the balance) — celý úhel, který setrvačka ujede během popudu (přes vidličku a vodítko) — **30° až 40°**.
- **Dvojí popudná plocha** — popud nastává dotykem dvou ploch: *impulse face a* na zubu krokového kola a *impulse face b* na palatě. U švýcarského páčkového kroku probíhá popud na obou plochách současně.

### Airyho teorém (1826)

Britský astronom George Biddell Airy v roce 1826 dokázal, že **chyba kyvadla je minimální, je-li popud udělen symetricky kolem nulového bodu** (okamžiku, kdy kyvadlo prochází svislou polohou). Tento princip — *Airy's condition* — je kritérium pro hodnocení kvality kroku: čím blíže je popud okamžiku průchodu nulou, tím přesnější je hodinový stroj. Grahamův klidový krok Airyho podmínku splňuje téměř ideálně, proto byl 200+ let standardem přesných astronomických hodin.

### Terminologická pasti

- **„Zdvih“** je strojírenský termín — v hodinářské literatuře se používá **„popud“**. „Zdvih“ je přípustný jen v sousloví **„úhel zdvihu“** (synonymum k „úhlu popudu“, Sladkovský 1947).
- **„Impuls“** je mezinárodní synonymum, v moderním cs textu (zejména po roce 1968) zcela rovnocenné s „popudem“.
- **„Pohon“** označuje *zdroj* energie (závaží, péro) — nikoli fázi kroku.

## Příbuzné termíny

[krok](/slovnik/krok) · [záchyt](/slovnik/zachyt) · [odpad](/slovnik/odpad) · [paleta](/slovnik/paleta) · [krokové kolo](/slovnik/krokove-kolo) · [úhel zdvihu](/slovnik/uhel-zdvihu)

## Reference

> „Krokové kolo je v klidu až do bodu 3, kdy se začne pootáčet zub a krokového kola klouže po šikmé ploše palety (tzv. **popudné ploše**) a uděluje kyvadlu **popud**, který trvá až do bodu 4.“
> — MARTÍNEK, Bohumil – ŘEHOŘ, Jaroslav. *Základy hodinářství.* SNTL, Praha 1964, s. 40.

> „Les échappemens à repos sont ceux dans lesquels la dent de la roue, s'échappant de dessus la palette ou **lévier d'impulsion**, tombe sur un plan circulaire ou sur une portion cylindrique portée par le régulateur.“
> — BERTHOUD, Ferdinand. *Histoire de la mesure du temps par les horloges.* Paris 1802.

> „Das Pendel muß über die Hemmung kleine **Impulse** erhalten, damit es die Widerstände der Reibung während des Schwingens und auch an der Hemmung überwinden kann.“
> — MARTÍNEK, Bohumil – ŘEHOŘ, Jaroslav. *Mechanische Uhren.* Praha 1968 (DE překlad „Základů hodinářství“), s. 19.

> „**Popud (impuls) je okamžik, ve kterém krokové kolo předává regulátoru energii potřebnou k udržení jeho kmitání.** Po dobu popudu zub krokového kola klouže po popudné ploše palety a tlačí ji do strany. **Čím kratší a soustředěnější je popud, tím méně narušuje izochronismus regulátoru** — proto jsou kroky s krátkým popudem (např. detentový krok chronometru) přesnější než kroky s dlouhým popudem (např. vřetenový krok)."
> — BUREŠ, Josef. *Hodinové stroje I.* SPN, Praha 1965 (kap. 4 *Krok*, popud a izochronismus).
