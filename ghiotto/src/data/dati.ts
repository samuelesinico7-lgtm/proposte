// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'F.lli Ghiotto', soc: 'F.lli Ghiotto S.n.c.', tipo: 'Organization', colore: '#eef0f1', fondata: '1963',
  via: 'Via Quintino Sella 2/A', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499059', telUrl: '+390444499059', fax: '0444 492059', email: 'info@fratellighiotto.it', piva: '03479290243', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Europa',
  temi: ['Aerografi', 'Pistole ad aria compressa', 'Raccordi rapidi', 'Gruppi filtro regolatore lubrificatore', 'Tubi per aria compressa'],
  cosa: 'Aerografi, pistole, raccordi e gruppi FRL per aria compressa, prodotti in Italia dal 1963.',
  cta: 'Richiedi il preventivo',
  invito: ['Che aria vi serve?', 'Diteci prodotto, pressione e quantità. Vi rispondiamo con il modello giusto e il prezzo.'],
  illustrazioni: 'L\'animazione iniziale è un\'illustrazione 3D ispirata ai loro aerografi. Foto e dati dei prodotti vengono dal catalogo F.lli Ghiotto 2021.',
};
const luogo = encodeURIComponent('F.lli Ghiotto Snc, Via Quintino Sella 2/A, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const catalogo = 'https://www.fratellighiotto.it/fratelli-ghiotto-products-2021-05.pdf';
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/settori/', 'Settori'], ['/scelta/', 'Trova il prodotto'], ['/azienda/', 'Azienda']];
