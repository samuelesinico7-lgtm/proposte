// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'RO.MI.', soc: 'RO.MI. S.r.l.', tipo: 'Organization', colore: '#eceff4', fondata: '',
  via: 'Via dell\'Artigianato 4/6', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499100', telUrl: '+390444499100', fax: '0444 499177', email: 'info@romicarpenteria.it', piva: '[da confermare]', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Nord Italia',
  temi: ['Carpenteria metallica', 'Taglio laser', 'Piegatura lamiera', 'Punzonatura', 'Saldatura'],
  cosa: 'Carpenteria metallica medio-leggera: taglio laser, punzonatura, piegatura e saldatura della lamiera, conto terzi.',
  cta: 'Richiedi il preventivo',
  invito: ['Che cosa vi serve in lamiera?', 'Mandate il DXF con materiale, spessore e quantità. Il preventivo è gratuito.'],
  illustrazioni: 'L\'animazione, le lamiere e i disegni sono illustrazioni al computer. Le fotografie vengono dal sito attuale e non mostrano per forza l\'officina.',
};
const luogo = encodeURIComponent('RO.MI. Srl, Via dell\'Artigianato 4, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/lavorazioni/', 'Lavorazioni'], ['/lamiere/', 'Lamiere'], ['/settori/', 'Settori'], ['/azienda/', 'Officina']];
