// Una riga per prodotto. Per aggiungerne uno copiate una riga: i filtri si aggiornano da soli.
export const tipi = { tappi: ['Tappi e riduzioni', 'Plugs and reducers'], raccordi: ['Raccordi', 'Fittings'], boccole: ['Boccole e spinotti', 'Bushings and pins'], dadi: ['Dadi e ghiere', 'Nuts and ring nuts'], tronchetti: ['Tronchetti', 'Nipples'], tiranti: ['Tiranti e distanziali', 'Tie rods and spacers'], altri: ['Altri pezzi', 'Other parts'] } as const;
export const settori = { termo: ['Termoidraulica', 'Plumbing and heating'], auto: ['Automotive', 'Automotive'], oleo: ['Oleodinamica', 'Hydraulics'], ufficio: ['Ufficio', 'Office furniture'] } as const;
export const materiali = { acciaio: ['Acciaio', 'Steel'], c4c: ['Acciaio C4C saldabile', 'Weldable C4C steel'] } as const;
export type Tipo = keyof typeof tipi; export type Settore = keyof typeof settori; export type Mat = keyof typeof materiali;
interface Prodotto { t: Tipo; s: Settore; m: Mat; n: [string, string]; d: [string, string]; f?: [string, string] }
const Z: [string, string] = ['Zincato o verniciato', 'Zinc-plated or painted'], C: [string, string] = ['[Finitura da confermare]', '[Finish to be confirmed]'];
export const prodotti: Prodotto[] = [
  { t: 'tappi', s: 'termo', m: 'acciaio', n: ['Tappo per radiatori', 'Radiator plug'], d: ['3/4", 1"1/4, 2"', '3/4", 1"1/4, 2"'], f: Z },
  { t: 'tappi', s: 'termo', m: 'acciaio', n: ['Riduzione per radiatori', 'Radiator reducer'], d: ['[Misure da confermare]', '[Sizes to be confirmed]'], f: Z },
  { t: 'tappi', s: 'termo', m: 'acciaio', n: ['Tappo Z-Line', 'Z-Line plug'], d: ['[Caratteristiche da confermare]', '[Features to be confirmed]'] },
  { t: 'raccordi', s: 'termo', m: 'c4c', n: ['Raccordo termoidraulico', 'Plumbing fitting'], d: ['Da saldare', 'For welding'] },
  { t: 'raccordi', s: 'termo', m: 'c4c', n: ['Raccordo a tre vie', 'Three-way fitting'], d: ['Da saldare', 'For welding'] },
  { t: 'raccordi', s: 'termo', m: 'c4c', n: ['Prolunga per saldatura', 'Weld extension'], d: ['[Lunghezze da confermare]', '[Lengths to be confirmed]'] },
  { t: 'tronchetti', s: 'termo', m: 'acciaio', n: ['Tronchetto', 'Nipple'], d: ['[Misure da confermare]', '[Sizes to be confirmed]'] },
  { t: 'tiranti', s: 'termo', m: 'acciaio', n: ['Tirante per vasi d\'espansione', 'Tie rod for expansion vessels'], d: ['[Misure da confermare]', '[Sizes to be confirmed]'] },
  { t: 'tiranti', s: 'termo', m: 'acciaio', n: ['Distanziale per vasi d\'espansione', 'Spacer for expansion vessels'], d: ['[Misure da confermare]', '[Sizes to be confirmed]'] },
  { t: 'boccole', s: 'auto', m: 'acciaio', n: ['Spinotto per motori', 'Engine pin'], d: ['A disegno del cliente', 'To customer drawing'] },
  { t: 'boccole', s: 'auto', m: 'acciaio', n: ['Boccola', 'Bushing'], d: ['A disegno del cliente', 'To customer drawing'] },
  { t: 'dadi', s: 'oleo', m: 'acciaio', n: ['Ghiera', 'Ring nut'], d: ['[Filetti da confermare]', '[Threads to be confirmed]'] },
  { t: 'dadi', s: 'oleo', m: 'acciaio', n: ['Dado', 'Nut'], d: ['[Filetti da confermare]', '[Threads to be confirmed]'] },
  { t: 'altri', s: 'ufficio', m: 'acciaio', n: ['Supporto per sedie', 'Chair support'], d: ['A disegno del cliente', 'To customer drawing'] },
].map((p) => ({ f: C, ...p })) as Prodotto[];
