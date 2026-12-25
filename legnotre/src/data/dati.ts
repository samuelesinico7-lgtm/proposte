// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Legnotre', soc: 'Legnotre Industriale S.r.l.', tipo: 'Organization', colore: '#f4f3ef', fondata: '1977',
  via: 'Via della Tecnica 29/31', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499339', telUrl: '+390444499339', fax: '0444 490555', email: 'commerciale@legnotre.com', piva: '02099750248', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Europa',
  temi: ['Pannelli per casseforme', 'Travi H20', 'Distanziatori', 'Cravatte per pilastri', 'Puntelli', 'Macchine pulisci pannelli'],
  cosa: 'Pannelli a tre strati, travi H20, accessori e macchine per casseforme.',
  cta: 'Richiedi il preventivo',
  invito: ['Che getto dovete fare?', 'Muro, pilastro o solaio. Mandate le misure o la distinta e vi prepariamo l\'offerta.'],
  illustrazioni: 'L\'animazione e i prodotti sono illustrazioni 3D indicative: forme, colori e misure vanno confrontati con il catalogo Legnotre.',
};
const luogo = encodeURIComponent('Legnotre Industriale Srl, Via della Tecnica 29, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/sistemi/', 'Sistemi'], ['/assistenza/', 'Assistenza'], ['/azienda/', 'Azienda']];
