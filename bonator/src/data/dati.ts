// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Bonator', soc: 'Bonator S.a.s. di Bonato Luca & C.', tipo: 'Organization', colore: '#0f2c23', fondata: '',
  via: 'Via Vecchia Ferriera 50', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 912088', telUrl: '+390444912088', fax: '', email: 'info@bonator.it', piva: '00897540241', whatsapp: '',
  social: [] as [string, string][], orari: 'Lunedì – venerdì 8.30 – 12.30 e 14.00 – 17.30', zona: 'Italia',
  temi: ['Gioielli in oro', 'Oreficeria', 'Anelli in oro', 'Bracciali in oro', 'Collane in oro', 'Orecchini in oro'],
  cosa: 'Gioielli in oro fatti a Vicenza, da tre generazioni di orafi.',
  cta: 'Richiedi il catalogo',
  invito: ['Vedete le collezioni', 'Scriveteci che negozio avete e quali collezioni vi interessano. Vi mandiamo il catalogo.'],
  illustrazioni: 'I gioielli del sito sono illustrazioni ispirate alla firma, non pezzi in catalogo.',
};
const luogo = encodeURIComponent('Bonator, Via Vecchia Ferriera 50, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/collezioni/', 'Collezioni'], ['/bottega/', 'La bottega'], ['/rivenditori/', 'Per i rivenditori'], ['/fiere/', 'Fiere']];
