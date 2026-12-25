// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'MUT Meccanica Tovo', soc: 'MUT Meccanica Tovo S.p.A.', tipo: 'Organization', colore: '#ffffff', fondata: '1974',
  via: 'Via Bivio San Vitale 54', cap: '36075', citta: 'Montecchio Maggiore', prov: 'VI',
  tel: '0444 491744', telUrl: '+390444491744', fax: '0444 490134', email: 'mut@mutmeccanica.com', piva: '00315130245', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari degli uffici da confermare]', zona: 'Italia ed estero',
  temi: ['Valvole di zona', 'Valvole miscelatrici', 'Valvole termostatiche', 'Gruppi di rilancio', 'Defangatori', 'Separatori idraulici', 'Accumuli inerziali'],
  cosa: 'Valvole e componenti per riscaldamento, raffrescamento e acqua sanitaria. Montecchio Maggiore, dal 1974.',
  cta: 'Richiedi un preventivo',
  invito: ['Avete una valvola in mente?', 'Diteci che cosa deve fare, la portata e quante ne servono all\'anno. Vi risponde l\'ufficio tecnico.'],
  illustrazioni: 'La valvola che si apre è un\'illustrazione al computer. Le foto dei prodotti e le schede tecniche sono di MUT.',
};
const luogo = encodeURIComponent('MUT Meccanica Tovo, Via Bivio San Vitale 54, 36075 Montecchio Maggiore VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/selettore/', 'Scegli la valvola'], ['/impianti/', 'Impianti'], ['/documentazione/', 'Schede e BIM'], ['/azienda/', 'Azienda']];
