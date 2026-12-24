// Codici, nomi e prezzi dal catalogo attuale. Le occasioni sono un suggerimento, da rivedere.
export const tipi = [['bracciali', 'Bracciali'], ['collane', 'Collane'], ['orecchini', 'Orecchini']];
export const occasioni = [['regalo', 'Un regalo'], ['amore', 'Per amore'], ['battesimo', 'Battesimo'], ['laurea', 'Laurea'], ['matrimonio', 'Matrimonio']];
const br = { t: 'bracciali', mis: 'S, M, L, XL', fin: 'Rodio, giallo, rosé', mat: 'Argento 925 con zirconi' };
const cl = { t: 'collane', mis: 'S, M, L', fin: 'Rodio, giallo, rosé', mat: 'Argento 925' };
const or = { t: 'orecchini', mis: '[da confermare]', fin: '[da confermare]', mat: 'Argento 925 [da confermare]' };
export type Gioiello = { c: string; n: string; p: number; o: string[]; d: string; t: string; mis: string; fin: string; mat: string };
export const gioielli: Gioiello[] = [
  { ...or, c: 'OR02', n: 'Tre lune', p: 30, o: ['regalo', 'laurea'], d: 'Tre lune una sotto l\'altra, dalla più piccola alla più grande.' },
  { ...cl, c: 'CL25', n: 'Cuore e margherite', p: 90, o: ['amore', 'matrimonio'], d: 'Un cuore grande e due margherite sulla catena.' },
  { ...br, c: 'BR04', n: 'Cuori lisci', p: 35, o: ['amore', 'regalo'], d: 'Una fila di cuori pieni che segue il polso.' },
  { ...br, c: 'BR05', n: 'Cuori traforati', p: 35, o: ['amore', 'regalo'], d: 'Solo il contorno dei cuori: leggero, quasi un disegno.' },
  { ...or, c: 'OR04', n: 'Tre stelle', p: 30, o: ['laurea', 'regalo'], d: 'Una piccola scia di stelle che si muove con te.' },
  { ...br, c: 'BR06', n: 'Cuori alternati', p: 35, o: ['amore', 'regalo'], d: 'Uno pieno e uno vuoto, per tutto il bracciale.' },
  { ...cl, c: 'CL28', n: 'Collana Cuori', p: 50, o: ['amore'], d: 'Il cuore come segno semplice, da portare tutti i giorni.' },
  { ...or, c: 'OR25', n: 'Quadrifoglio', p: 20, o: ['laurea', 'regalo'], d: 'Quattro foglie, per chi ha un esame o un nuovo inizio.' },
  { ...cl, c: 'CL29', n: 'Cuore pendente', p: 50, o: ['amore', 'matrimonio'], d: 'Un cuore solo, al centro della catena.' },
  { ...br, c: 'BR07', n: 'Sinfonia di cuori', p: 35, o: ['amore', 'matrimonio'], d: 'Cuori vicini, uno accanto all\'altro.' },
  { ...or, c: 'OR03', n: 'Tre croci', p: 30, o: ['regalo'], d: 'Tre croci in fila, lunghe e leggere.' },
  { ...or, c: 'OR15', n: 'Scintille d\'Amore', p: 20, o: ['amore', 'regalo'], d: 'Due piccoli cuori che prendono la luce.' },
  { ...or, c: 'OR27', n: 'Croce', p: 20, o: ['battesimo', 'regalo'], d: 'Una croce essenziale, senza niente di troppo.' },
];
export const nomeTipo = (t: string) => ({ bracciali: 'Bracciale', collane: 'Collana', orecchini: 'Orecchini' })[t]!;
export const euro = (n: number) => `${n} €`;
