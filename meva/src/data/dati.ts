// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Meva', soc: 'Meva (Meccanica Vantin) S.r.l.', tipo: 'Organization', colore: '#eceef2', fondata: '1970',
  via: 'Via Quintino Sella 4/6', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 499110', telUrl: '+390444499110', fax: '0444 499149', email: 'info@mevameccanica.com', piva: '00232450247', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia',
  temi: ['Alberi motore', 'Alberi per elettropompe', 'Tornitura CNC', 'Saldatura a frizione', 'Rettifica CNC'],
  cosa: 'Alberi motore su disegno per elettropompe e motori elettrici. Lavorazioni meccaniche conto terzi dagli anni Settanta.',
  cta: 'Invia il disegno',
  invito: ['Avete un disegno?', 'Mandatelo con diametro, lunghezza e quantità. Vi rispondiamo con prezzo e tempi.'],
  illustrazioni: 'L\'albero che si costruisce in apertura è un\'illustrazione al computer. Le fotografie sono di Meva.',
};
const luogo = encodeURIComponent('Meva Srl, Via Quintino Sella 4, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/alberi-motore/', 'Alberi motore'], ['/lavorazioni/', 'Lavorazioni'], ['/qualita/', 'Qualità'], ['/azienda/', 'Azienda']];
