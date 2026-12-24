// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Stimamiglio', soc: 'Stimamiglio S.r.l.', tipo: 'Electrician', colore: '#ffffff', fondata: '1938',
  via: 'Via della Meccanica 2', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 566122', telUrl: '+390444566122', fax: '', email: 'info@stimamiglio.com', piva: '03190320246', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari degli uffici da confermare]', zona: 'Italia ed estero',
  temi: ['Impianti elettrici industriali', 'Trasformatori di potenza', 'Trasformatori di distribuzione', 'Quadri elettrici', 'Cabine elettriche', 'Impianti fotovoltaici'],
  cosa: 'Impianti elettrici, trasformatori e quadri a Vicenza, dal 1938.',
  cta: 'Richiedi un sopralluogo',
  invito: ['Vediamo l\'impianto', 'Diteci che intervento serve e dove. Vi richiama un tecnico per fissare il sopralluogo.'],
  illustrazioni: 'Il trasformatore che si apre è un\'illustrazione al computer. Le fotografie vengono dall\'archivio dell\'azienda.',
};
const luogo = encodeURIComponent('Stimamiglio, Via della Meccanica 2, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/impianti/', 'Impianti'], ['/trasformatori/', 'Trasformatori'], ['/quadri/', 'Quadri'], ['/assistenza/', 'Assistenza'], ['/progetti/', 'Progetti'], ['/azienda/', 'Azienda']];
/** Interventi richiedibili e, per ognuno, le taglie tra cui scegliere. */
export const interventi: Record<string, string[]> = {
  'Nuovo impianto': ['Alta tensione', 'Media tensione', 'Bassa tensione', 'Non lo so ancora'],
  Trasformatore: ['Fino a 3150 kVA', 'Da 3150 kVA a 16 MVA', 'Per forno a induzione', 'Per convertitore', 'Non lo so ancora'],
  Quadro: ['Media tensione, 12-24 kV', 'Bassa tensione', 'Automazione', 'Non lo so ancora'],
  Fotovoltaico: ['Fino a 100 kW', 'Da 100 kW a 1 MW', 'Oltre 1 MW', 'Non lo so ancora'],
  Manutenzione: ['Cabina', 'Trasformatore', 'Quadro', 'Impianto', 'Guasto in corso'],
};
