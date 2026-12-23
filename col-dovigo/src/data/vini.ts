import w from './bottiglie.json';
export const ditta = { nome: 'Cantina Col Dovigo', soc: 'Soc. Agr. Coldovigo S.S.', via: 'Via Brogliati Contro 38', cap: '36042', citta: 'Breganze', prov: 'VI', tel: '0445 874264', telUrl: '+390445874264', email: 'info@coldovigo.com', piva: '03146120245' };
export const mappa = 'https://www.google.com/maps/search/?api=1&query=Cantina%20Col%20Dovigo%2C%20Via%20Brogliati%20Contro%2038%2C%2036042%20Breganze%20VI';
export const orari = [['Lunedì – venerdì', '10–12 e 15–19'], ['Sabato', '9–18.30'], ['Domenica e festivi', 'chiuso']];
export interface Vino { id: string; n: string; tipo: 'Bollicine' | 'Bianchi' | 'Rossi' | 'Dolci'; uva: string; d: string; tavola?: string; c: string }
export const vini: Vino[] = [
  { id: 'brut', n: 'Perlena Brut', tipo: 'Bollicine', uva: 'Vespaiola', d: 'Bollicina fine, che mette in luce il profumo del vitigno di casa.', c: '#5d6b4a' },
  { id: 'extradry', n: 'Perlena Extra Dry', tipo: 'Bollicine', uva: 'Vespaiola, millesimato', d: 'Metodo Charmat. Acidità e morbidezza in equilibrio, finale lungo e minerale. È pronto a inizio primavera.', tavola: 'Aperitivo e risotto all\'asparago bianco di Bassano', c: '#4a5a3a' },
  { id: 'vespaiolo', n: 'Vespaiolo', tipo: 'Bianchi', uva: 'Vespaiola', d: 'Giallo paglierino con riflessi verdi. Sa di pompelmo e mandorla, è fresco e sapido.', tavola: 'Bacalà alla vicentina con polenta gialla di mais Marano', c: '#7c6017' },
  { id: 'superiore', n: 'Vespaiolo Superiore', tipo: 'Bianchi', uva: 'Vespaiola, selezione Vignariva', d: 'L\'espressione più complessa e matura del Vespaiolo.', c: '#3f4a34' },
  { id: 'rivole', n: 'Rivole', tipo: 'Bianchi', uva: 'Uvaggio bianco di Breganze', d: 'Profumo e mineralità portati all\'estremo.', c: '#686521' },
  { id: 'santivan', n: 'Sant\'Ivan', tipo: 'Bianchi', uva: 'Uvaggio bianco di Breganze', d: 'Bianco delle colline vulcaniche, aromatico e minerale.', c: '#59652a' },
  { id: 'groppello', n: 'Groppello', tipo: 'Rossi', uva: 'Groppello di Breganze', d: 'Vitigno locale quasi scomparso. Rosso rubino, profuma di viole, mirtilli e pepe nero.', tavola: 'Torresano allo spiedo', c: '#4b2a6b' },
  { id: 'cabernet', n: 'Cabernet', tipo: 'Rossi', uva: 'Cabernet', d: 'Una varietà principe di Breganze, che dà il meglio sulle pendici del monte Santa Lucia.', c: '#28406f' },
  { id: 'paezza', n: 'Paezza', tipo: 'Rossi', uva: 'Merlot in purezza', d: 'Breganze Rosso, morbido e suadente.', c: '#334a7d' },
  { id: 'bragetti', n: 'Bragetti', tipo: 'Rossi', uva: 'Merlot', d: 'L\'espressione più evoluta del merlot sulle colline vulcaniche. Struttura, morbidezza e persistenza.', c: '#8c1c22' },
  { id: 'suam', n: 'Suam', tipo: 'Rossi', uva: 'Merlot passito e Cabernet Sauvignon fresco', d: 'Velluto. Un anno di riposo in botte e uno in bottiglia.', c: '#7a1420' },
  { id: 'torcolato', n: 'Torcolato', tipo: 'Dolci', uva: 'Vespaiola appassita', d: 'Giallo dorato, con un aroma di uva passita e miele. Riposa in botte da un anno e mezzo fino a quattro anni.', tavola: 'Zaeti, i biscotti di mais con l\'uvetta', c: '#9a5a05' },
];
export const larga = (id: string) => (w as Record<string, number>)[id];
export const stagioni = [
  { t: 'La gemma', p: 'La Vespaiola si sveglia presto e matura tardi.', f: 'gemma', a: 'Foglie nuove su un tralcio di vite' },
  { t: 'L\'estate', p: 'A metà pomeriggio scende una brezza dall\'Altopiano di Asiago. Il sole matura, il fresco conserva i profumi.', f: 'verde', a: 'Le colline di Breganze coperte di vigneti' },
  { t: 'Le vespe', p: 'Quando riescono a bucare la buccia, l\'uva è dolce al punto giusto. Forse il nome Vespaiola viene da qui.', f: 'vespaiola', a: 'Un grappolo dorato di Vespaiola al sole' },
  { t: 'La vendemmia', p: 'La Vespaiola si raccoglie nella seconda metà di settembre, il Groppello a metà ottobre.', f: 'groppello', a: 'Un grappolo di Groppello blu scuro' },
  { t: 'Il riposo', p: 'Le foglie cadono, la vigna si ferma. Intanto, al coperto, l\'uva migliore sta asciugando.', f: 'autunno', a: 'I vigneti di collina con i colori dell\'autunno' },
];
