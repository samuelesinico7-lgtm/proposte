// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'La Terza Luna', soc: 'La Terza Luna S.r.l.', tipo: 'JewelryStore', colore: '#12131a', fondata: '',
  via: 'Via Vecchia Ferriera 50', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 964254', telUrl: '+390444964254', fax: '', email: 'info@laterzaluna.com', piva: '[da confermare]', whatsapp: '',
  social: [['Instagram', 'https://www.instagram.com/laterzaluna2025'], ['Facebook', 'https://www.facebook.com/laterzalunagioielli']] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia',
  temi: ['Gioielli in argento', 'Gioielli in bronzo', 'Bracciali in argento', 'Orecchini', 'Collane', 'Idee regalo'],
  cosa: 'Gioielli in argento e bronzo fatti a mano. Vicenza.',
  cta: 'Vedi i gioielli', ctaUrl: '/gioielli/',
  invito: ['Non sai quale scegliere?', 'Dicci per chi è e quanto vuoi spendere. Ti rispondiamo con due o tre idee.'],
  illustrazioni: 'La luna in apertura e i gioielli sono illustrazioni al computer: mancano le fotografie dei pezzi veri.',
};
const luogo = encodeURIComponent('La Terza Luna, Via Vecchia Ferriera 50, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/gioielli/', 'Gioielli'], ['/marchio/', 'Il marchio'], ['/su-misura/', 'Personalizza'], ['/misure/', 'Misure'], ['/spedizioni/', 'Spedizioni e resi']];
