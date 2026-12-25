// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'P.A. Perazzolo', soc: 'P.A. Perazzolo S.r.l.', tipo: 'Organization', colore: '#f1f2f3', fondata: '1975',
  via: 'Strada del Capitello 19', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 491880', telUrl: '+390444491880', fax: '', email: 'perazzolo@perazzolo.com', piva: '04269600245', whatsapp: '',
  social: [] as [string, string][], orari: 'Lunedì-venerdì 8:00-12:30 e 14:00-18:00', zona: 'Italia ed estero',
  temi: ['Ruote per mobili', 'Ruote per sedie', 'Ruote per carrelli', 'Torneria automatica e CNC', 'Stampaggio materie plastiche'],
  cosa: 'Ruote per arredamento e carrelli, torneria CNC e stampaggio di materie plastiche. Montecchio Maggiore, dal 1975.',
  cta: 'Preventivo ruote',
  invito: ['Quante ruote vi servono?', 'Diteci dove vanno, quanto peso portano e come si fissano. Lavoriamo solo con le aziende.'],
  illustrazioni: 'La ruota che si monta è un\'illustrazione al computer. Le foto dei prodotti sono di P.A. Perazzolo.',
};
const luogo = encodeURIComponent('P.A. Perazzolo, Strada del Capitello 19, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/ruote-arredamento/', 'Ruote per arredo'], ['/ruote-carrelli/', 'Ruote per carrelli'], ['/torneria/', 'Torneria'], ['/stampaggio/', 'Stampaggio'], ['/azienda/', 'Azienda']];
