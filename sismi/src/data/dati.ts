// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Creazioni Sismi', soc: 'Creazioni Sismi, marchio di Misis S.r.l.', tipo: 'Organization', colore: '#0b4a5e', fondata: '1986',
  via: 'Via dell\'Edilizia 56', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 961334', telUrl: '+390444961334', fax: '', email: 'info@creazionisismi.it', piva: '01870840244', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia ed estero',
  temi: ['Smaltatura di gioielli', 'Produzione orafa conto terzi', 'Microfusione a cera persa', 'Galvanica', 'Accessori moda', 'Laboratorio orafo'],
  cosa: 'Smaltatura e produzione di gioielli conto terzi, a Vicenza.',
  cta: 'Chiedi un preventivo', ctaUrl: '/contatti/',
  invito: ['Avete una collezione in mente?', 'Basta una bozza, un disegno o una foto. Vi diciamo come si può fare.'],
  illustrazioni: 'Il fiore smaltato in apertura e i campioni di colore sono illustrazioni al computer. Le fotografie vengono dal sito attuale di Creazioni Sismi.',
};
const luogo = encodeURIComponent('Creazioni Sismi, Via dell\'Edilizia 56, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/smaltatura/', 'Smaltatura'], ['/campionario/', 'Campionario'], ['/lavorazioni/', 'Lavorazioni'], ['/gioielli/', 'Gioielli'], ['/brand/', 'Per i brand'], ['/azienda/', 'Chi siamo']];
export const colori = [['corallo', 'Corallo'], ['ambra', 'Ambra'], ['turchese', 'Turchese'], ['petrolio', 'Petrolio'], ['zaffiro', 'Zaffiro'], ['viola', 'Viola'], ['bianco', 'Bianco'], ['nero', 'Nero']];
export const finiture = [['lucido', 'Lucido', 'Liscio e pieno, riflette come uno specchio.'], ['sabbia', 'Sabbia', 'Ruvido alla vista, con piccoli punti di luce.'], ['madreperla', 'Madreperla', 'Cambia tono a seconda di come lo si guarda.'], ['trasparente', 'Trasparente', 'La luce lo attraversa e accende il colore.']];
