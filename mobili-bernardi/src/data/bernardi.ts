import cat from './catalogo.json';
export interface Mobile { s: string; c: string; sub: string; k: string; t: string; d: string; l: string[]; m: string | null; p: number | null; a: boolean; f: [number, number, number][] }
const ordine = ['tavoli', 'sedie', 'credenze', 'soggiorno', 'notte', 'studio', 'sconto', 'antichi'];
export const mobili = (cat as unknown as Mobile[]).slice().sort((a, b) => ordine.indexOf(a.c) - ordine.indexOf(b.c));
export const ditta = { nome: 'Mobili Bernardi Amedeo', soc: 'Mobili Bernardi Amedeo s.n.c.', via: 'Via Capitano Alessio 72', cap: '36027', citta: 'Rosà', prov: 'VI', tel: '0424 85306', telUrl: '+39042485306', wa: 'https://wa.me/39042485306', email: 'info@mobilibernardiamedeo.it', piva: '02698440241' };
export const mappa = 'https://www.google.com/maps/search/?api=1&query=Mobili%20Bernardi%20Amedeo%2C%20Via%20Capitano%20Alessio%2072%2C%2036027%20Ros%C3%A0%20VI';
export const reparti = [
  { id: 'tavoli', n: 'Tavoli', d: 'Quadrati, rettangolari, ovali e rotondi. Molti si allungano.' }, { id: 'sedie', n: 'Sedie e poltroncine', d: 'Impagliate, imbottite o con lo schienale in paglia di Vienna.' }, { id: 'credenze', n: 'Credenze e vetrine', d: 'Basse, alte, scantonate, con o senza vetrina.' }, { id: 'soggiorno', n: 'Soggiorno e ingresso', d: 'Porta TV, tavolini, armadietti e mobili da entrata.' },
  { id: 'notte', n: 'Camera', d: 'Comò, comodini, letti, armadi e camere complete.' }, { id: 'studio', n: 'Studio', d: 'Librerie, scrivanie e scrittoi.' }, { id: 'sconto', n: 'Svendita', d: 'Pezzi pronti, con il prezzo scontato già scritto.' }, { id: 'antichi', n: 'Mobili antichi', d: 'Pezzi originali, uno solo per tipo.' },
];
export const legni: Record<string, string> = { noce: 'Noce', ciliegio: 'Ciliegio', rovere: 'Rovere', ulivo: 'Ulivo', olmo: 'Olmo', laccato: 'Laccato' };
export const orari = [['Lunedì – venerdì', '8.30–12.00', '14.30–19.30'], ['Sabato', '8.30–12.00', '15.00–19.00'], ['Domenica', 'chiuso', '15.00–19.00']];
