// Articoli visibili sul sito attuale di Mia Gioielli: codice e fotografia sono i loro, la descrizione dice solo quello che si vede.
export interface Zona { s: string; n: string; h1: string; tit: string; desc: string; testo: string; forme: string[]; attenti: string; nota?: string }
export interface Articolo { c: string; f: string; n: string; z: string; colore: string; pietra: string; indossato?: boolean }
export const zone: Zona[] = [
  { s: 'naso', n: 'Naso', h1: 'Piercing per il naso in oro, Vicenza', tit: 'Piercing naso in oro 18 kt, ingrosso Vicenza | Mia Gioielli', desc: 'Piercing per il naso in oro 750‰ bianco e giallo, con zirconi cubici e diamanti. Asta piegata, anellini e motivi a spirale. Mia Gioielli, Vicenza.', testo: 'Una pietra piccola, un\'asta piegata che la tiene ferma. È la famiglia più ampia: pietra tonda, quadrata, a fiore, a stella, oppure un anellino che gira intorno alla narice.', forme: ['asta', 'anello'], attenti: 'L\'asta piegata si infila ruotando. Il verso della piega cambia tra narice destra e sinistra: scrivetelo nell\'ordine.' },
  { s: 'ombelico', n: 'Ombelico', h1: 'Piercing per l\'ombelico in oro, Vicenza', tit: 'Piercing ombelico in oro 18 kt, Vicenza | Mia Gioielli', desc: 'Piercing per l\'ombelico in oro 750‰ con pietre, cuori e stelle pendenti. Barretta curva con pallina a vite. Mia Gioielli, Vicenza.', testo: 'La barretta curva segue la piega della pelle. Sopra una pallina che si svita, sotto la parte che si guarda: una pietra grande, un cuore, una stella.', forme: ['curva'], attenti: 'Contano due misure: lo spessore della barretta e la lunghezza utile tra le due palline, misurata dritta e non lungo la curva.' },
  { s: 'labbro', n: 'Labbro', h1: 'Labret e piercing per il labbro in oro, Vicenza', tit: 'Labret in oro 18 kt per piercer, Vicenza | Mia Gioielli', desc: 'Labret per il labbro con testa in oro e pietra, bianco e giallo, barretta con base piatta. Mia Gioielli, Vicenza, per negozi e studi di piercing.', testo: 'All\'interno una base piatta che non dà fastidio ai denti, all\'esterno solo la pietra. Il labret va bene anche per trago ed elice.', forme: ['dritta'], attenti: 'Appena fatto il foro serve una barretta più lunga, per il gonfiore. Quella definitiva si sceglie a guarigione finita.' },
  { s: 'orecchio', n: 'Orecchio', h1: 'Piercing per l\'orecchio ed ear cuff in oro, Vicenza', tit: 'Piercing orecchio ed ear cuff in oro 18 kt, Vicenza | Mia Gioielli', desc: 'Ferro di cavallo, piercing per trago e lobo ed ear cuff in oro 18 kt. Mia Gioielli, Vicenza, per negozi, gioiellerie e studi di piercing.', testo: 'Dal lobo al trago. Il ferro di cavallo ha due palline che si svitano, l\'ear cuff si appoggia al bordo dell\'orecchio e non chiede nessun foro.', forme: ['ferro', 'cuff'], attenti: 'Per il ferro di cavallo si misura il diametro interno. L\'ear cuff si adatta con le dita: si apre una volta sola e poco, per non stancare il metallo.' },
];
export const articoli: Articolo[] = [
  { c: 'F-09023', f: 'a-09023', n: 'Barretta curva, testa tonda coperta di pietre', z: 'ombelico', colore: 'bianco', pietra: 'pave' },
  { c: 'F045910GS0', f: 'a-045910g', n: 'Asta piegata, pietra tonda', z: 'naso', colore: 'giallo', pietra: 'una' },
  { c: 'F-09199', f: 'a-09199', n: 'Anellino con fila di pietre', z: 'naso', colore: 'bianco', pietra: 'pave', indossato: true },
  { c: 'F-09028', f: 'a-09028', n: 'Ferro di cavallo con due palline', z: 'orecchio', colore: 'bianco', pietra: 'senza' },
  { c: 'F056500BS7', f: 'a-056500', n: 'Asta piegata, pietra quadrata', z: 'naso', colore: 'bianco', pietra: 'una' },
  { c: 'F-04948', f: 'a-04948', n: 'Barretta curva con stella pendente', z: 'ombelico', colore: 'bianco', pietra: 'pave' },
  { c: 'F-09202 e F-09203', f: 'a-09202', n: 'Labret con testa e pietra, bianco e giallo', z: 'labbro', colore: 'bianco giallo', pietra: 'una' },
  { c: 'F-09201', f: 'a-09201', n: 'Motivo a tre spirali', z: 'naso', colore: 'rosa', pietra: 'senza', indossato: true },
  { c: 'F053050BS0', f: 'a-053050', n: 'Asta piegata, pietra a fiore', z: 'naso', colore: 'bianco', pietra: 'una' },
  { c: 'F-09025', f: 'a-09025', n: 'Barretta curva con cuore pendente', z: 'ombelico', colore: 'bianco', pietra: 'pave' },
  { c: 'F055170GS9', f: 'a-055170', n: 'Asta piegata, pietra tonda grande', z: 'naso', colore: 'giallo', pietra: 'una' },
  { c: 'F-09205', f: 'a-09205', n: 'Bottone tondo per il lobo, bordo blu', z: 'orecchio', colore: 'bianco', pietra: 'senza', indossato: true },
  { c: 'F-05680', f: 'a-05680', n: 'Barretta curva, grande pietra incassata', z: 'ombelico', colore: 'bianco', pietra: 'una' },
  { c: 'F-09154', f: 'a-09154', n: 'Asta piegata, stella satinata', z: 'naso', colore: 'bianco', pietra: 'senza' },
  { c: 'F045910BS0', f: 'a-045910b', n: 'Asta piegata, pietra tonda', z: 'naso', colore: 'bianco', pietra: 'una' },
  { c: 'F060270BS7', f: 'a-060270', n: 'Asta piegata, pietra tonda a griffe', z: 'naso', colore: 'bianco', pietra: 'una' },
];
export const colori: Record<string, string> = { bianco: 'Bianco', giallo: 'Giallo', rosa: 'Rosa' };
export const pietre: Record<string, string> = { una: 'Una pietra', pave: 'Più pietre', senza: 'Senza pietre' };
/** Misure di uso comune nel piercing. Quelle prodotte da Mia vanno confermate. */
export const misure = [
  { z: 'Narice', forma: 'Asta piegata', mm: '0,8', g: '20G', lun: '6,5 – 7 mm', chi: 'Piega dell\'asta' },
  { z: 'Narice', forma: 'Anellino', mm: '0,8 – 1,0', g: '20G – 18G', lun: '8 mm di diametro interno', chi: 'A incastro' },
  { z: 'Ombelico', forma: 'Barretta curva', mm: '1,6', g: '14G', lun: '10 mm', chi: 'Pallina a vite' },
  { z: 'Labbro', forma: 'Labret', mm: '1,2', g: '16G', lun: '8 mm, 10 mm da nuovo', chi: 'Testa a vite, base piatta' },
  { z: 'Trago, elice', forma: 'Labret', mm: '1,2', g: '16G', lun: '6 mm', chi: 'Testa a vite, base piatta' },
  { z: 'Orecchio', forma: 'Ferro di cavallo', mm: '1,2', g: '16G', lun: '8 – 10 mm di diametro interno', chi: 'Due palline a vite' },
  { z: 'Bordo dell\'orecchio', forma: 'Ear cuff', mm: '–', g: '–', lun: 'Si regola a mano', chi: 'Nessun foro' },
];
