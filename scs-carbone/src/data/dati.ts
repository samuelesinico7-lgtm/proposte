// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'S.C.S. Carbone', soc: 'S.C.S. di Carbone Andrea', tipo: 'LocalBusiness', colore: '#15299a', fondata: '1973',
  via: 'Via Vecchia Ferriera 155', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 562600', telUrl: '+390444562600', fax: '', email: 'info@scscarbone.com', piva: '[da confermare]', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e distretto orafo',
  temi: ['Stampi per oreficeria', 'Trance per minuteria metallica', 'Officina meccanica', 'Trance orafe'],
  cosa: 'Stampi e trance per oreficeria e minuteria metallica. Officina meccanica a Vicenza dal 1973.',
  cta: 'Chiedi un preventivo', ctaUrl: '/preventivo/',
  invito: ['Avete già il disegno?', 'Mandatelo in DXF o PDF. Se avete solo il pezzo, chiamateci.'],
  illustrazioni: 'La prima animazione e i disegni sono illustrazioni, non stampi o pezzi prodotti da S.C.S.',
};
const luogo = encodeURIComponent('S.C.S. di Carbone Andrea, Via Vecchia Ferriera 155, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/stampi/', 'Stampi'], ['/trance/', 'Trance'], ['/minuteria/', 'Minuteria'], ['/lavorazioni/', 'Lavorazioni'], ['/settori/', 'Settori'], ['/azienda/', 'Chi siamo']];
