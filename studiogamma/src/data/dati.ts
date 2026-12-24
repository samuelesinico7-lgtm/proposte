// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Studio Gamma', soc: 'Studio Gamma S.r.l.', tipo: 'LocalBusiness', colore: '#17181c', fondata: '',
  via: 'Via Savona 110', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 267522', telUrl: '+390444267522', fax: '', email: 'amministrazione@studiogammasrl.it', piva: '[P.IVA da confermare]', whatsapp: '',
  social: [['LinkedIn', 'https://it.linkedin.com/company/studio-gamma-srl']] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e provincia',
  temi: ['Noleggio stampanti', 'Stampanti Canon', 'Noleggio plotter', 'Gestione documentale', 'Production printing'],
  cosa: 'Noleggio, vendita e assistenza di stampanti e plotter Canon a Torri di Quartesolo, Vicenza.',
  cta: 'Calcola il canone', ctaUrl: '/canone/',
  invito: ['Quanto vi costa stampare?', 'Mandateci una bolletta della stampa o anche solo il numero di pagine: vi diciamo dove si risparmia.'],
  illustrazioni: 'La stampante della prima pagina, la pila di carta e i fogli colorati sono immagini al computer, non modelli in catalogo.',
};
export const assistenza = { tel: '0444 267515', telUrl: '+390444267515' };
const luogo = encodeURIComponent(`Studio Gamma, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/noleggio/', 'Noleggio'], ['/vendita/', 'Vendita'], ['/software/', 'Software'], ['/assistenza/', 'Assistenza'], ['/per-chi/', 'Per chi'], ['/azienda/', 'Azienda']];
// Per mostrare il canone nel calcolatore scrivete qui i vostri prezzi. Finché sono null il sito prepara la richiesta senza numeri.
export const listino: { base: number | null; pagBN: number | null; pagColore: number | null } = { base: null, pagBN: null, pagColore: null };
