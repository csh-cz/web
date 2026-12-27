import tagsWhitelist from './tags.json';

/**
 * České názvy tagů pro zobrazení. Klíč tagu (slug v tags.json a v URL) je bez
 * diakritiky; co tu není, ukáže se tak, jak je — jen s mezerami místo spojovníků.
 */
const TAG_LABELS: Record<string, string> = {
  // typ
  vezni: 'věžní', kapesni: 'kapesní', naramkove: 'náramkové', nastenne: 'nástěnné', stolni: 'stolní',
  slunecni: 'sluneční', vodni: 'vodní', pisecne: 'písečné', kvetinove: 'květinové', decimalka: 'decimálka',
  atomove: 'atomové', budik: 'budík', sitovky: 'síťovky', 'jednotny-cas': 'jednotný čas',
  pichacky: 'píchačky', digi: 'digitální', 'kuzelove-kyvadlo': 'kuželové kyvadlo',
  'preletave-kyvadlo': 'přelétavé kyvadlo', vysivane: 'vyšívané',
  // pohon, regulátor
  mechanicke: 'mechanické', zavazi: 'závaží', elektricke: 'elektrické', elektromagneticke: 'elektromagnetické',
  pneumaticke: 'pneumatické', 'radio-rizeno': 'řízené rádiem', 'gps-rizeno': 'řízené GPS',
  'ntp-rizeno': 'řízené NTP', synchronni: 'synchronní', setrvacka: 'setrvačka', 'ladici-vidlice': 'ladicí vidlice',
  // období
  '1700s': '18. století', '1800s': '19. století', '1900s': '20. století', '2000s': '21. století',
  // stav
  funkcni: 'funkční', nefunkcni: 'nefunkční', restaurovane: 'restaurované', polofunkcni: 'polofunkční',
  nalezovy: 'nálezový stav', 'pred-restaurovanim': 'před restaurováním',
  // krok
  'krok-graham': 'Grahamův krok', 'krok-amant': 'Amantův krok', 'krok-vreteno': 'vřetenový krok',
  'krok-kotva': 'kotvový krok', 'krok-kolicek': 'kolíčkový krok', 'krok-clement': 'Clementův krok',
  'krok-hipp': 'Hippův krok', 'krok-winnerl': 'Winnerlův krok', 'krok-benoit-robert': 'Robertův krok',
  'krok-lihyr': 'krok s lihýřem', 'krok-denison-gravitacni': 'Denisonův gravitační krok',
  // místo, kontext
  sobeslav: 'Soběslav', decin: 'Děčín', praha: 'Praha', cesko: 'Česko', slovensko: 'Slovensko',
  evropa: 'Evropa', svet: 'svět', diy: 'DIY', popularizace: 'popularizace', 'historie-spolku': 'historie spolku',
  'prazsky-orloj': 'pražský orloj', 'preklad-pramene': 'překlad pramene',
  'tematicka-vystava': 'tematická výstava', westminster: 'Westminster', 'big-ben': 'Big Ben',
  // umístění
  'hlavni-sal': 'sál věžních hodin', 'rohova-vitrina-vedlejsi': 'rohová vitrína', 'volne-vedlejsi': 'volně v sálu elektro',
  // výrobce
  prokes: 'Prokeš', elektrocas: 'Elektročas', brillie: 'Brillié', 'wenzel-mellner': 'Wenzel Mellner',
  iwc: 'IWC', 'michael-christ': 'Michael Christ', 'paul-zieux': 'Paul Zieux', krecmer: 'Krečmer',
  thondel: 'Thöndel', manesova: 'Mánesovi', 'solari-udine': 'Solari Udine',
};

const vyrobci = new Set<string>(tagsWhitelist.vyrobce);

export function tagLabel(tag: string): string {
  const label = TAG_LABELS[tag];
  if (label) return label;
  const vitrina = tag.match(/^vitrina-(\d)-(hlavni|vedlejsi)$/);
  if (vitrina) return `vitrína ${vitrina[1]} (${vitrina[2] === 'hlavni' ? 'sál věžních hodin' : 'sál elektro'})`;
  const text = tag.replaceAll('-', ' ');
  return vyrobci.has(tag) ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}
