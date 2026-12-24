// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Mosca Guido', soc: 'Mosca Guido', tipo: 'Organization', colore: '#34180f', fondata: '1990',
  via: 'Via Vecchia Ferriera 50', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 966175', telUrl: '+390444966175', fax: '', email: 'commerciale@moscaguido.it', piva: '02147820241', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia ed estero',
  temi: ['Gioielli in oro', 'Filo diamantato', 'Gioielli su misura', 'Anelli in oro', 'Collane in oro', 'Manifattura orafa'],
  cosa: 'Gioielli in oro con filo diamantato, fatti a Vicenza dal 1990.',
  cta: 'Richiedi il catalogo', ctaUrl: '/contatti/',
  invito: ['Vedete le collezioni', 'Scriveteci chi siete e cosa vendete. Vi mandiamo il catalogo e fissiamo un incontro.'],
  illustrazioni: 'L\'anello che si avvolge è un\'illustrazione al computer. Le fotografie dei gioielli vengono dal sito attuale di Mosca Guido.',
};
const luogo = encodeURIComponent('Mosca Guido, Via Vecchia Ferriera 50, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/collezioni/', 'Collezioni'], ['/filo-diamantato/', 'Il filo diamantato'], ['/su-misura/', 'Su misura'], ['/buyer/', 'Per i buyer'], ['/azienda/', 'Chi siamo']];
export const fasi = [
  ['Il bozzetto', 'Uno schizzo a mano, una foto, un\'idea detta a voce. Basta per cominciare.'],
  ['Il progetto', 'Studiamo volume, peso e filo. Vi diciamo in che oro conviene farlo.'],
  ['Il laboratorio', 'Si avvolge il filo, si taglia e si salda con il laser. Tutto in casa.'],
  ['Il colore', 'La galvanica dà la tinta. Poi il controllo, e il gioiello parte.'],
];
export const colori = [['giallo', 'Giallo', 'Il colore dell\'oro, senza altro.'], ['bianco', 'Bianco', 'Freddo e luminoso, mette in risalto le pietre.'], ['rose', 'Rosé', 'Caldo, vicino al colore della pelle.'], ['cioccolato', 'Cioccolato', 'Bruno e profondo, la tinta più insolita.'], ['nero', 'Nero', 'I tagli del filo brillano come di notte.']];
export const carati = [[9, 375], [14, 585], [18, 750], [22, 916]];
