// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Michielotto', soc: 'Michielotto S.n.c.', tipo: 'Organization', colore: '#f3f6f9', fondata: '1960',
  via: 'Via dell\'Artigianato 12/A', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499142', telUrl: '+390444499142', fax: '', email: 'info@michielotto.net', piva: '[da confermare]', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Veneto',
  temi: ['Tornitura', 'Fresatura CNC', 'Rettifica', 'Foratura', 'Carpenteria leggera'],
  cosa: 'Officina meccanica conto terzi dal 1960: tornitura, fresatura CNC, rettifica, foratura e carpenteria leggera.',
  cta: 'Richiedi la lavorazione',
  invito: ['Avete un pezzo da fare?', 'Mandateci il disegno, il materiale e la quantità. Va bene anche un pezzo solo.'],
  illustrazioni: 'Il pezzo in apertura e i disegni sono illustrazioni, non lavori dell\'azienda.',
};
const luogo = encodeURIComponent('Michielotto Snc, Via dell\'Artigianato 12, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/lavorazioni/', 'Lavorazioni'], ['/settori/', 'Settori'], ['/parco-macchine/', 'Parco macchine'], ['/officina/', 'Officina']];
