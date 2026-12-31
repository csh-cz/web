/**
 * Rejstřík hodinových kroků (escapements) zmíněných napříč články.
 *
 * Krok je mechanismus, který přerušuje pohyb soukolí v pravidelných intervalech
 * a předává energii oscilátoru (kyvadlo, balanc). Definuje přesnost hodin.
 *
 * Toto jsou stuby pro budoucí podrobné technické články.
 */
export interface Krok {
  slug: string;
  jmeno: string;
  aliasy: string[];
  vynalezce: string | null;
  rok: string | null;
  shrnuti: string;
  charakteristika: string;
  relatedSlugs: string[];
  /** Skupina pro řazení v indexu */
  skupina: 'rane' | 'klasicke' | 'presne' | 'volne' | 'elektricke' | 'elektronicke';
  /** Bibliografické reference. Vykreslí se v /kroky/<slug> jako sekce
   *  „Literatura a odkazy“.
   *  - `bibKey` → CSL položka v Zotero (preferováno) → ISO 690 přes citeproc-js
   *  - `title` (+ `url`/`note`) fallback pro položky mimo Zotero
   *    (historické patenty, aukční katalogy, …)  */
  references?: Array<{
    bibKey?: string;
    title?: string;
    url?: string;
    pages?: string;
    note?: string;
  }>;
  /** Obrazové prameny — historické výkresy, patenty, fotky exemplářů.
   *  Zobrazí se v /kroky/<slug> v sekci „Obrazové prameny“ pod
   *  charakteristikou. Každý obrázek MUSÍ mít credit (autor/zdroj/licence). */
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
    /** Autor / zdroj / licence — povinný. Pravidlo „vždy zdroj a copyright“. */
    credit: string;
  }>;
}

export const kroky: Krok[] = [
  {
    slug: 'vretenovy-krok',
    jmeno: 'Vřetenový krok',
    aliasy: ['vřetenový krok', 'vřetenového kroku', 'vřetenem', 'vřeteno', 'verge'],
    vynalezce: 'neznámý',
    rok: 'přelom 13. a 14. století',
    shrnuti:
      'Nejstarší krok mechanických hodin. Vřeteno se dvěma paletami střídavě zachycuje zuby korunového kola. Nejprve pracoval s lihýřem, později s kyvadlem a v kapesních hodinkách se setrvačkou. V některých zemích se udržel až do počátku 19. století.',
    charakteristika:
      'Vratný krok, který potřebuje velký výkyv. Oscilátor je téměř stále v záběru s kolem, a proto chod závisí na hnací síle.',
    relatedSlugs: [
      'budiky1',
      'akvizice-2015-2025',
      'kardasova-recice',
      'ohlednuti2011',
      'muzea-cr',
      'pilovky',
      'sezona2013',
      'svarcvaldky-17stol',
      'svarcvaldky-18stol',
      'inv-A004-vezni-18-stol',
      'vez1',
      'inv-A005-vezni-18-stol-spindl',
      'vezni-muzejicko-evropa',
    ],
    skupina: 'rane',
  },
  {
    slug: 'kotvovy-krok',
    jmeno: 'Kotvový krok',
    aliasy: ['kotvový krok', 'kotvového kroku', 'kotva', 'kotvou', 'recoil', 'anchor'],
    vynalezce: 'Robert Hooke / William Clement',
    rok: '~1670',
    shrnuti:
      'Kyvadlový krok s kotvou, jejíž palety střídavě zachycují zuby krokového kola. Kolo se otáčí ve stejné rovině, v jaké kýve kotva. Funkčně podstatně přesnější než vřetenový krok a umožnil přechod na dlouhá kyvadla. Pojmenován podle tvaru kotvy podobné lodní.',
    charakteristika:
      'Krokové kolo při každém kyvu o něco couvne, proto se krok nazývá vratný (anglicky recoil). Udržel se v hodinách s krátkým kyvadlem a pružinovým pohonem.',
    relatedSlugs: [
      'akvizice-2015-2025',
      'hinspirace',
      'sobeslav3',
      'sobeslav2c',
      'inv-A006-vezni-michael-christ',
      'vez1',
    ],
    skupina: 'klasicke',
  },
  {
    slug: 'grahamuv-krok',
    jmeno: 'Grahamův krok',
    aliasy: ['Grahamův', 'Grahamova', 'Graham', 'deadbeat'],
    vynalezce: 'George Graham',
    rok: '1715',
    shrnuti:
      'Vylepšený kotvový krok bez zpětného pohybu krokového kola — odtud anglický název "deadbeat" (mrtvý úder). Ramena kotvy mají speciálně tvarované klidové plochy soustředné s osou rotace, takže během klidu kyvadla se kolo nepohybuje.',
    charakteristika:
      'Vyšší přesnost než klasický kotvový krok. Standardní řešení pro pendlovky a regulátory 18.–19. století, dnes typické pro kvalitní věžní stroje.',
    relatedSlugs: ['akvizice-2015-2025', 'inv-A001-vezni-hiemann-1884'],
    skupina: 'presne',
  },
  {
    slug: 'amantuv-krok',
    jmeno: 'Amantův krok',
    aliasy: ['Amantův', 'Amantova', 'Amantovým', 'Amant'],
    vynalezce: 'Pierre Amant',
    rok: '~1741',
    shrnuti:
      'Klidový krok, jehož krokové kolo má místo zubů kolíčky vsazené kolmo do boku věnce. Zabírá do nich kotva ve tvaru nůžek. Kolo se vyrábělo snáz než ozubené kolo Grahamova kroku, proto se krok rozšířil u věžních hodin.',
    charakteristika:
      'Jean-André Lepaute krok zdokonalil: kolíčky seslabil na polovinu a osadil je ve dvou řadách po obou stranách kola. V této podobě ho používali i čeští věžní hodináři 19. století.',
    relatedSlugs: ['akvizice-2015-2025', 'inv-A014-vezni-hodiny-paul-zieux'],
    skupina: 'presne',
  },
  {
    slug: 'robertuv-krok',
    jmeno: 'Robertův krok',
    aliasy: [
      'Robertův krok',
      'Robertova kroku',
      'Robertovým krokem',
      'krok Adolphe Roberta',
      'krok Roberta de Sancerre',
      'Roberta de Sancerre',
      'kolíčkový kotvový krok se středovou kotvou',
    ],
    vynalezce: 'Léon Émile Adolphe Robert (Sancerre)',
    rok: '1852',
    shrnuti:
      'Klidový kotvový krok s kolíčkovým krokovým kolem a se středově umístěnou kotvou — kombinace Grahamova kroku (kotva) a kolíčkového kroku (kolíčky místo zubů). Patent 1852, představen 1855 na pařížské světové výstavě.',
    charakteristika:
      'V dobové francouzské literatuře (Gros, Saunier, Revue chronométrique) kritizován jako kompromis, který spojuje slabiny obou výchozích řešení — kotva je stejně náročná na výrobu jako Grahamova, kolíčkové kolo více práce než ploché kolo, kolíky špatně drží olej. Existuje i převrácená varianta od A.-L. Vérité (1806–1887). V Čechách byl jeho hlavním uživatelem Jan Prokeš ze Sobotky, a to od roku 1868 (po vypršení patentu) — pravděpodobně se s ním seznámil na pařížské výstavě 1867. Nejstarší dochovaný exemplář pochází ze zámku Býchory (1868), dnes vystavený v expozici Hodinária. V odborné literatuře dříve označován jako „krok Roberta de Sancerre“ — Sancerre je však místo původu, ne příjmení; správně Robertův krok podle Léona Émile Adolphe Roberta ze Sancerre. Otázka původu je nicméně otevřená: Curt Dietzschold ho v knize Die Turmuhren (1894) označuje jako „Älterer Stiftengang“ (starší kolíčkový krok) a v práci Simona Stampfera o věžních hodinách na radnici ve Lvově je týž mechanismus zobrazen už roku 1839, tedy 13 let před Robertovým patentem. V principu jde o kombinaci Grahamova kroku (kotva) a Amantova kolíčkového kroku, oba dostupné už v první polovině 18. století — Robertův patent z 1852 možná jen formálně registroval konstrukci, kterou hodináři používali nezávisle už dříve. Hlavní praktický problém: kolíčky musí být v krokovém kole absolutně rovnoměrně osazené, jinak se mění dopad na pravou a levou paletu — typický příklad obtížného ladění je věžní stroj L. Prokeše z Jičína (1905) na zámku Milíčeves, kde výrobce řešil nepřesnost vrtání individuálním zeslabováním palet a opilováním kolíčků.',
    relatedSlugs: [
      'inv-A002-vezni-prokes-1868-soubor',
      'akvizice-2015-2025',
      'inv-A031-vezni-francie',
    ],
    skupina: 'klasicke',
    /**
     * Reference z autorské studie Knespl 2023 (Zpravodaj SPSH 38, s. 10–13).
     * Ten článek je primární zdroj nápravy zavádějícího názvu „krok Roberta
     * de Sancerre“ a jeho poznámkový aparát mapuje historické prameny:
     * patent 1852, dobové kritiky (Gros 1913, Saunier 1887, Revue chronométrique
     * 1857), Michalovu kompilaci 1980/1987 která chybu zavedla do české
     * literatury, plus české kontexty (Klementinum, Frič Paměti, Raabs).
     */
    references: [
      { bibKey: 'knesplRobertuvKrokOprava2023' },
      { bibKey: 'knesplJanProkesHodinar2018', note: 'Pozn. 1 — biografie Jana Prokeše ze Sobotky (1818–1890), hlavního českého uživatele kroku.' },
      { bibKey: 'michalHodinyOdGnomonu1980', pages: '87', note: 'Pozn. 2 — první vydání, zde poprvé v češtině označení „krok Roberta de Sancerre“ (chybné).' },
      { bibKey: 'michalHodinyOdGnomonu1987', pages: '78', note: 'Pozn. 3 — druhé vydání, chyba převzata.' },
      { bibKey: 'grosEchappementsDhorlogesMontres1913', pages: '70–71', note: 'Pozn. 4–5 — primární popis kroku z roku 1913, zdroj francouzského „Robert de Sancerre“.' },
      { bibKey: 'saunierTreatiseModernHorology1887', pages: '564', note: 'Pozn. 6 — anglická kritika kroku, autor neuveden („provincial clockmaker“).' },
      {
        title: 'BENOIT, François Célestin a Léon Émile Adolphe ROBERT. Échappements de pendules. Patent č. 1BB13653. Paříž, 22. července 1852.',
        url: 'https://archives.inpi.fr/ark:55749/1ef04195dae2698ab7af0050568c1d46',
        note: 'Pozn. 7 — původní francouzský patent (15letá ochrana).',
      },
      { bibKey: 'RevueChronometrique1857', pages: '153', note: 'Pozn. 8 — dobová francouzská kritika kroku (1857).' },
      { bibKey: 'kavkovaVezniHodinyAstronomicke2001', note: 'Pozn. 9 — Klementinské hodiny s Robertovým krokem (Praha).' },
      { bibKey: 'fricPametiIII1963', pages: '283', note: 'Pozn. 10 — vzpomínka na hodináře Prokeše ve spolku Česká beseda v Paříži (možná návštěva 1867).' },
      { bibKey: 'himmlerHradRaabsUhrenmuseum2019', pages: '29–31', note: 'Pozn. 11 — věžní stroj s Robertovým krokem na rakouském hradě Raabs.' },
      {
        title: 'Aukce Antikvity Praha, s.r.o., 38. aukce — Historické zbraně, stará technika a užité umění, 2022, položka 9414.',
        note: 'Pozn. 12 — nesignovaný věžní stroj získaný v aukci 2022 (dnes Hodinárium Děčín, inv. č. 31).',
      },
      { bibKey: 'bonninDescriptionVilleSancerre1999', note: 'Pozn. 13 — kronika města Sancerre, údaje o Robertovi (zemřel před 1876).' },
      // Doplňkové prameny k otázce „Älterer Stiftengang“ (mimo poznámkový aparát Knespl 2023)
      { bibKey: 'dietzscholdTurmuhrenMitEinschluss1984', note: 'Tafel 4, Fig. 51 — krok zde popsán jako „Älterer Stiftengang“ (starší kolíčkový krok); 1984 reprint německého originálu z Weimaru 1894.' },
      { bibKey: 'dietzscholdHemmungenUhrenIhre1905', note: 'Standardní práce o hodinových krocích, dostupná na Internet Archive.' },
      {
        title: 'STAMPFER, Simon. Pojednání o vylepšení věžních hodin a nových hodinách na radnici ve Lvově. 1839.',
        note: 'Detailní výkres stroje zobrazuje týž mechanismus jako Robertův krok (kotva nad kolíčkovým kolem se středovou kotvou) — 13 let před patentem 1852.',
      },
    ],
    images: [
      {
        src: '/img/kroky/robertuv-krok/dietzschold-1894-fig51.png',
        alt: 'Dietzschold 1894, Tafel 4, Fig. 51 — výkres označený „Älterer Stiftengang“',
        caption: 'Curt Dietzschold v knize Die Turmuhren (1894) označuje tento krok jako „Älterer Stiftengang“ — starší kolíčkový krok. Tabule IV, obr. 51.',
        credit: 'Reprodukce: DIETZSCHOLD, Curt. Die Turmuhren. Weimar 1894 (repr. Leipzig 1984), Tafel 4, Fig. 51. Public domain (autor † 1922).',
      },
      {
        src: '/img/kroky/robertuv-krok/stampfer-1839-lvov.png',
        alt: 'Stampfer 1839 — výkres věžního stroje na radnici ve Lvově s kolíčkovým krokem',
        caption: 'Simon Stampfer (1839) popisuje věžní hodiny na radnici ve Lvově s týmž mechanismem — kotva (A) nad kolíčkovým krokovým kolem (R), kyvadlo (V), tyč (P). 13 let před Robertovým patentem.',
        credit: 'Reprodukce: STAMPFER, Simon. O věžních hodinách na radnici ve Lvově. 1839. Public domain (autor † 1864).',
      },
      {
        src: '/img/kroky/robertuv-krok/patent-fr-1852.jpg',
        alt: 'Originální patentní výkres Benoita & Roberta z 18. května 1852',
        caption: 'Faksimile francouzského patentu č. 1BB13653 z 18. května 1852. Patent zahrnoval několik různých hodinových kroků; Robertův klidový kotvový krok s kolíčkovým kolem byl jen jedním z nich.',
        credit: 'Reprodukce: BENOIT, F. C. a L. É. A. ROBERT. Patent FR 1BB13653, Paříž 18. května 1852. Archiv INPI Paris, public domain (státní archiv).',
      },
    ],
  },
  {
    slug: 'denisonuv-gravitacni-krok',
    jmeno: 'Denisonův gravitační krok',
    aliasy: [
      'Denisonův krok',
      'gravitační krok',
      'Big Ben krok',
      'double three-legged gravity escapement',
      'Grimthorpe escapement',
    ],
    vynalezce: 'Edmund Beckett Denison (Lord Grimthorpe)',
    rok: '1852',
    shrnuti:
      'Dvojitý třícípý gravitační krok (double three-legged gravity escapement), použitý ve Westminster Great Clock (Big Ben) 1854. Kyvadlo dostává impuls vždy ze stejné výšky od malé gravitační páky, kterou krokové kolo pouze zvedá — odstraňuje slabinu předchozích kroků (citlivost na kolísání pohonné síly).',
    charakteristika:
      'Kombinovaný oscilátor + remontoár v jediné jednotce. Standardem pro nejpřesnější věžní hodiny 2. poloviny 19. století. V Čechách aplikoval Romuald Božek 1864 (Karlínská strojírna Daněk + Holub) pro kostel sv. Cyrila a Metoděje v Praze-Karlíně.',
    relatedSlugs: [],
    skupina: 'presne',
  },
  {
    slug: 'hippuv-prerusovac',
    jmeno: 'Hippův přerušovač',
    aliasy: ['Hipp', 'Hippův', 'Hippova', 'Hipp-Toggle'],
    vynalezce: 'Matthäus Hipp',
    rok: '1843',
    shrnuti:
      'Elektromechanický oscilátor využívaný v master-clock systémech. Kyvadlo má vlastní pohon přes elektromagnet, který se sepne pouze když amplituda kyvu klesne pod práh — odtud anglické "toggle". Princip se uplatnil u přesných matičních hodin.',
    charakteristika:
      'Energie do oscilátoru jen když je třeba, mezi tím kyvadlo kmitá volně. Doménou systémů Pulsynetic, Bürk a dalších elektrických hodinových sítí.',
    relatedSlugs: ['elektricke2', 'pulsynetic'],
    skupina: 'elektricke',
  },
  {
    slug: 'retrogradni-zobrazovani',
    jmeno: 'Retrográdní zobrazování',
    aliasy: ['retrográdní', 'retrográd', 'retrograde'],
    vynalezce: '— (zobrazovací technika)',
    rok: '17.–18. století',
    shrnuti:
      'Není to krok v užším slova smyslu, ale charakteristický mechanizmus zobrazení času — ručička přejíždí oblouk, na konci se vrací na začátek. V kombinaci s elektronickým ovládáním (Chronulator) umožňuje zajímavé zobrazení času.',
    charakteristika:
      'Vyžaduje rychlý vratný pohyb, často řešený pružinou nebo magneticky. V mechanických hodinách je realizován přes pero spojené s vačkou.',
    relatedSlugs: ['inv-A176-retrogradni-hodiny-kavalir'],
    skupina: 'volne',
  },
  {
    slug: 'elektronicky-krok',
    jmeno: 'Elektronický krok',
    aliasy: ['elektronický krok', 'elektronický', 'quartz krok', 'krystalový krok', 'piezoelektrický oscilátor'],
    vynalezce: 'více vývojových linií',
    rok: '~1960–1970',
    shrnuti:
      'Bezkontaktní krok řízený polovodičovou elektronikou. Oscilátor je typicky piezoelektrický krystal (quartz) na frekvenci 32 768 Hz, jejíž signál se děliči dělí na sekundový impuls. Ten ovládá krokový motorek (stepper) nebo Lavet motor pohánějící ručky. U hodin tohoto typu zaniká klasický mechanický krok — funkci přerušování energie přebírá tranzistor.',
    charakteristika:
      'Mnohem vyšší přesnost než mechanika (typicky ±15 s/měsíc bez kompenzace). Žádné tření palet. Doména náramkových quartz hodinek 1970+ a hodinových strojů Pragotron od 60. let. Bez mikroprocesoru, jen analogová / TTL elektronika.',
    relatedSlugs: [],
    skupina: 'elektronicke',
  },
  {
    slug: 'elektronicky-mikroprocesorovy-krok',
    jmeno: 'Elektronický krok s mikroprocesorem',
    aliasy: ['mikroprocesorový krok', 'elektronický s mikroprocesorem', 'MCU krok', 'řízený mikroprocesorem'],
    vynalezce: 'více vývojových linií',
    rok: '~1985–dosud',
    shrnuti:
      'Rozšíření elektronického kroku o mikroprocesor (MCU), který přebírá řízení motorku a může synchronizovat čas s externím etalonem (DCF77 dlouhovlnný signál, GPS, NTP přes síť). Umožňuje automatickou korekci letního/zimního času, kompenzaci teploty, samočinnou diagnostiku a remote management.',
    charakteristika:
      'Přesnost řádově ±1 s/rok díky externí synchronizaci. Mobatime, Bodet, Bürk Mobatime moderní řady. U sítí veřejných hodin nezbytné — bez MCU by každý číselník vyžadoval ruční nastavení po výpadku napájení.',
    relatedSlugs: [],
    skupina: 'elektronicke',
  },
  // === Doplněno 2026-05-26: chronologická řada krok-typů ===
  {
    slug: 'tompionuv-kotouckovy-krok',
    jmeno: 'Tompionův kotoučkový krok',
    aliasy: ['Tompionův krok', 'kotoučkový krok', 'Tompion escapement'],
    vynalezce: 'Thomas Tompion',
    rok: '~1690–1695',
    shrnuti:
      'Klidový krok s jednostranným popudem. Kotouček s výřezem na hřídeli setrvačky; zuby krokového kola vstupují do výřezu a předávají popud. Předchůdce a inspirace pro Grahamův válcový krok (kolem 1720).',
    charakteristika:
      'Vysoké třecí ztráty mezi kotoučkem a hranami zubů. Jednostranný popud = nižší účinnost než pozdější válcový krok. Tompion řešení nepublikoval; zachovalo se málo exemplářů.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'valcovy-krok',
    jmeno: 'Válcový krok',
    aliasy: ['válcový krok', 'válečkový krok', 'cylindrický krok', 'chod válcový', 'cylinder escapement', 'Zylinderhemmung'],
    vynalezce: 'Thomas Tompion / George Graham',
    rok: '1695, konečná podoba kolem 1720',
    shrnuti:
      'Klidový krok pro hodinky. Kotvu nahrazuje dutý ocelový váleček s výřezem na hřídeli setrvačky. Tompion ho sestrojil v roce 1695 a Graham mu dal konečnou podobu. V levných kapesních hodinkách se udržel až do 20. století.',
    charakteristika:
      'Setrvačka dostává popud při každém kyvu. Zub se o váleček tře po celou dobu klidu, a setrvačka proto nekýve volně.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'grasshopper-krok',
    jmeno: 'Grasshopper-krok (Harrisonův)',
    aliasy: ['Grasshopper', 'Harrisonův krok', 'kobylkový krok', 'grasshopper escapement'],
    vynalezce: 'John Harrison',
    rok: 'kolem 1722',
    shrnuti:
      'Krok s kloubovými paletami, které po zubech téměř nekloužou a po uvolnění odskočí jako nohy kobylky. Vznikl při stavbě hodin pro Brocklesby Park. Harrison ho použil také v přesných kyvadlových hodinách a v námořních časoměrech H1 až H3.',
    charakteristika:
      'Vratný krok s nepatrným třením, palety se nemažou. Je náročný na seřízení a běžně se nerozšířil.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'duplexni-krok',
    jmeno: 'Duplexní krok',
    aliasy: ['duplex escapement', 'krok duplexní', 'dvoukolý duplexní', 'jednokolý duplexní', 'Duplexhemmung'],
    vynalezce: 'Jean Baptiste Dutertre',
    rok: '~1724',
    shrnuti:
      'Klidový krok s dvojí řadou zubů na krokovém kole — jedna v rovině obvodu (klidová), druhá kolmo jako kolíčky (popud). Setrvačka dostává popud pouze v jednom směru kyvu. Pierre Le Roy zjednodušil na jednokolou variantu.',
    charakteristika:
      'Vyšší přesnost než válcový krok, ale výrobně náročnější. Hlavně v kvalitních kapesních hodinkách 18.–19. století. Varianta seconde morte (mrtvé sekundy).',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'anglicky-kotvovy-krok',
    jmeno: 'Anglický kotvový krok',
    aliasy: ['anglický kotvový krok', 'krok kotvový anglický', 'Mudgeův krok', 'English lever escapement', 'detached lever'],
    vynalezce: 'Thomas Mudge',
    rok: 'kolem 1755',
    shrnuti:
      'Volný kotvový krok pro hodinky se špičatými zuby krokového kola. Kotva předává setrvačce popud vidličkou a po zbytek kyvu je setrvačka volná. Popudná plocha je celá na paletách.',
    charakteristika:
      'Spolehlivým se stal až po zavedení vtažného úhlu, které se připisuje Leschotovi (1825). Vychází z něj švýcarský krok.',
    relatedSlugs: [],
    skupina: 'volne',
  },
  {
    slug: 'carkovy-krok',
    jmeno: 'Čárkový krok',
    aliasy: ['čárkový krok', 'krok čárkový', 'virgule escapement', 'échappement à virgule', 'double-virgule'],
    vynalezce: 'sporné: Jean-André Lepaute nebo Jean-Antoine Lépine',
    rok: 'kolem 1750',
    shrnuti:
      'Klidový krok kapesních hodinek 18. století. Hřídel setrvačky nese zahnuté raménko podobné čárce, francouzsky virgule. O dvojitou variantu se přeli Lepaute a Caron, pozdější dramatik Beaumarchais. Akademie věd dala v roce 1754 za pravdu Caronovi.',
    charakteristika:
      'Olej se na třecích plochách neudržel a krok se rychle opotřebovával. Vytlačil ho válcový krok.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'earnshawuv-krok',
    jmeno: 'Earnshawův chronometrický krok',
    aliasy: ['Earnshawův krok', 'krok chronometrický Earnshawův', 'spring detent escapement', 'chronometer escapement'],
    vynalezce: 'Thomas Earnshaw',
    rok: 'kolem 1780',
    shrnuti:
      'Volný zarážkový krok lodních chronometrů. Krokové kolo drží tenká pružinová zarážka se záchytným kamenem. Setrvačka dostává popud při každém druhém kyvu a jinak kýve volně.',
    charakteristika:
      'Popudné plochy se nemažou. Krok je citlivý na otřesy, a proto se hodí hlavně pro chronometry v Cardanově závěsu.',
    relatedSlugs: [],
    skupina: 'volne',
  },
  {
    slug: 'berthouduv-krok',
    jmeno: 'Berthoudův chronometrický krok',
    aliasy: ['Berthoudův krok', 'krok chronometrický berthoudův', 'pivoted detent escapement'],
    vynalezce: 'Ferdinand Berthoud',
    rok: 'kolem 1770',
    shrnuti:
      'Volný zarážkový krok pro lodní chronometry. Berthoud navázal na Pierra Le Roye a používal zarážku pružinovou i otočnou na čepech. Setrvačka dostává popud při každém druhém kyvu.',
    charakteristika:
      'Obsahuje všechny prvky pozdějšího chronometrového kroku. Berthoudovy stroje šly dobře, byly však velké a nákladné.',
    relatedSlugs: [],
    skupina: 'volne',
  },
  {
    slug: 'litherlanduv-krok',
    jmeno: 'Litherlandův krok',
    aliasy: ['Litherlandův krok', 'krok chronometrický litherlandův', 'rack lever escapement'],
    vynalezce: 'Peter Litherland',
    rok: '1791',
    shrnuti:
      'Kotvový krok pro kapesní hodinky, anglicky rack lever. Kotva nese ozubený hřeben, který zabírá do pastorku na hřídeli setrvačky. Setrvačka je proto s kotvou stále spojená a krok není volný. Litherland ho patentoval v roce 1791 a vyráběl se hlavně v Liverpoolu.',
    charakteristika:
      'Byl přesnější než běžný vřetenový krok, ale stálý záběr hřebenu s pastorkem zvyšoval tření. Postupně ho vytlačil volný kotvový krok.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'cernolesky-krok',
    jmeno: 'Černoleský krok',
    aliasy: ['černoleský krok', 'krok kotvový černoleský', 'schwarzwaldský krok', 'Schwarzwälder Hemmung', 'Black Forest escapement'],
    vynalezce: 'neznámý, Schwarzwald',
    rok: 'přelom 18. a 19. století',
    shrnuti:
      'Vratný kotvový krok s kotvou ohnutou z pásku ocelového plechu. Název má podle hodin ze Schwarzwaldu, rozšířil se však i do dalších levných kyvadlových hodin.',
    charakteristika:
      'Výroba je levná a oprava snadná. Pro přesné hodiny se krok nehodí.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'brocotuv-krok',
    jmeno: 'Brocotův krok',
    aliasy: ['Brocotův krok', 'krok Brocotův', 'Brocot escapement', 'pin pallet escapement', 'Brocot-Hemmung'],
    vynalezce: 'rodina Brocotů, nejčastěji Achille Brocot',
    rok: '19. století',
    shrnuti:
      'Kolíčkový krok francouzských stolních hodin. Palety kotvy tvoří dva kolíčky půlkruhového průřezu, často z kamene. U mnoha hodin je krok umístěn vpředu na číselníku, aby byl vidět.',
    charakteristika:
      'Řadí se mezi klidové kroky, kolo však nepatrně couvá. Podle Hajna je jen o málo méně přesný než Grahamův krok.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'mannhardtuv-krok',
    jmeno: 'Mannhardtův krok',
    aliasy: ['Mannhardtův krok', 'krok mannhardtův', 'Mannhardt escapement', 'Mannhardt-Hemmung'],
    vynalezce: 'Johann Mannhardt',
    rok: 'počátek 60. let 19. století',
    shrnuti:
      'Krok věžních hodin bez krokového kola. Kyvadlo kýve volně a jednou za minutu nebo za půl minuty dostane popud pádem závažíčka. V Praze ho stavěli Ludvík Hainz a Václav Krečmer.',
    charakteristika:
      'Popud určuje jen závažíčko, takže ho nemění vítr v ručkách ani houstnoucí olej.',
    relatedSlugs: [],
    skupina: 'volne',
  },
  {
    slug: 'rieflerov-krok',
    jmeno: 'Rieflerův krok',
    aliasy: ['Rieflerův krok', 'krok kotvový pružinový (systém Riefler)', 'Riefler escapement', 'Riefler-Hemmung'],
    vynalezce: 'Sigmund Riefler',
    rok: '1889',
    shrnuti:
      'Krok přesných kyvadlových hodin pro hvězdárny. Kyvadlo nedostává náraz od kotvy, ale popud z nepatrného ohnutí svých závěsných pružin. Závěs i kotva jsou v rámečku, který spočívá břity na achátových pánvích.',
    charakteristika:
      'Průměrná variace dobrých strojů činila několik setin sekundy za den. Firma vyrobila něco přes 600 hodin.',
    relatedSlugs: [],
    skupina: 'presne',
  },
  {
    slug: 'svycarsky-krok',
    jmeno: 'Švýcarský krok',
    aliasy: ['švýcarský krok', 'švýcarský kotvový krok', 'krok kotvový švýcarský', 'kotvový krok', 'Swiss lever escapement', 'lever escapement'],
    vynalezce: 'švýcarská hodinářská výroba',
    rok: '~1860 (moderní podoba)',
    shrnuti:
      'Moderní standard pro hodinky — volný kotvový krok s lopatkovými zuby krokového kola. Vychází z anglického kotvového kroku Thomase Mudgeho (~1755). Popud sdílen mezi paletou a šikmou plochou zubu.',
    charakteristika:
      '~99 % mechanických náramkových hodinek 20.–21. st. (Patek Philippe, Rolex, Omega, Seiko). V cs literatuře (Martínek 1964) označován prostě „švýcarský krok“, nikoli páčkový. Co-axial varianta Daniels 1975 / Omega 1999.',
    relatedSlugs: [],
    skupina: 'volne',
  },
  {
    slug: 'leonharduv-krok',
    jmeno: 'Leonhardův krok',
    aliasy: ['Leonhardův krok', 'krok kotvový Leonhardův', 'Leonhard escapement'],
    vynalezce: 'F. Leonhard',
    rok: '2. polovina 19. st.',
    shrnuti:
      'Volný kotvový krok ve formě modifikace Grahamova klidového kroku se segmentovými zakřivenými paletami. Vyvinul německý hodinář F. Leonhard.',
    charakteristika:
      'Alternativa pro kvalitní německé stojací regulátory 19. st. Krok se neujal jako standard.',
    relatedSlugs: [],
    skupina: 'presne',
  },
  {
    slug: 'flammenvilluv-krok',
    jmeno: 'Flammenvillův krok',
    aliasy: ['Flammenvillův krok', 'krok flammenvillův', 'Flammenville escapement'],
    vynalezce: 'Flammenville',
    rok: '18. st.',
    shrnuti:
      'Modifikace vřetenového kroku, v níž jsou původní palety nahrazeny válečky s plošnými výbrusy. Pokus o vylepšení rovnoměrnosti vřetenového kroku.',
    charakteristika:
      'Historicky málo rozšířený typ. Technická kuriozita 18. století.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
  {
    slug: 'de-bethunuv-dvoupakovy-krok',
    jmeno: 'Chevalier de Béthunův dvoupákový krok',
    aliasy: ['dvoupákový krok', 'de Béthunův krok', 'Chevalier de Béthune escapement'],
    vynalezce: 'Chevalier de Béthune',
    rok: '18. st.',
    shrnuti:
      'Nejstarší druh ze skupiny rohatkových kroků s plochým krokovým kolem s čelním ozubením a dvěma pákami. Experimentální typ mimo hlavní vývojovou linii.',
    charakteristika:
      'Historicky málo rozšířen. Patří k řadě experimentálních rohatkových konstrukcí 18.–19. století.',
    relatedSlugs: [],
    skupina: 'klasicke',
  },
];

export const krokyBySlug = new Map(kroky.map((k) => [k.slug, k]));

/** Vrátí seznam kroků zmíněných v daném článku. */
export function krokyProClanek(clanekSlug: string): Krok[] {
  return kroky.filter((k) => k.relatedSlugs.includes(clanekSlug));
}

export const skupinaLabel: Record<Krok['skupina'], string> = {
  rane: 'Rané kroky',
  klasicke: 'Klasické kroky',
  presne: 'Přesné kroky',
  volne: 'Volné a zobrazovací',
  elektricke: 'Elektromechanické',
  elektronicke: 'Elektronické a digitální',
};
