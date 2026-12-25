// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Eltech', soc: 'Eltech S.r.l.', tipo: 'Organization', colore: '#f3f5f9', fondata: '1987',
  via: 'Via della Tecnica 19', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499450', telUrl: '+390444499450', fax: '0444 499433', email: 'info@eltech87.it', piva: '01926450246', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia',
  temi: ['Filo di rame stagnato', 'Trafilatura del rame', 'Multifilo di rame', 'Fili per cavi elettrici'],
  cosa: 'Trafilatura e stagnatura del filo di rame per cavi elettrici, dal 1987.',
  cta: 'Richiedi un\'offerta',
  invito: ['Che filo vi serve?', 'Diametro, nudo o stagnato, chili e bobina. Bastano queste quattro cose per un\'offerta.'],
  illustrazioni: 'L\'animazione e i disegni in scala sono illustrazioni al computer. Le fotografie vengono dal sito attuale di Eltech.',
};
const luogo = encodeURIComponent('Eltech Srl, Via della Tecnica 19, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/tabella/', 'Tabella tecnica'], ['/applicazioni/', 'Applicazioni'], ['/qualita/', 'Qualità'], ['/azienda/', 'Azienda']];
