// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Mia Gioielli', soc: 'Mia Gioielli S.r.l.', tipo: 'Organization', colore: '#d9ae9d', fondata: '',
  via: 'Via dell\'Edilizia 106', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 955006', telUrl: '+390444955006', fax: '', email: 'info@miagioielli.it', piva: '03568270247', whatsapp: '',
  social: [] as [string, string][], orari: 'Da lunedì a venerdì, 8.30 – 17.00', zona: 'Italia',
  temi: ['Piercing in oro 750', 'Piercing anallergici', 'Piercing naso', 'Piercing ombelico', 'Labret', 'Ear cuff', 'Gioielli in oro'],
  cosa: 'Piercing e gioielli in oro 750‰, da Vicenza. Per negozi, gioiellerie e studi di piercing.',
  cta: 'Ordina il campionario',
  invito: ['Il campionario, nel vostro studio', 'Diteci chi siete e quali piercing vi servono: prepariamo la proposta per il vostro banco.'],
  illustrazioni: 'La prima animazione e i disegni con le misure sono illustrazioni. Le fotografie degli articoli vengono dal sito attuale di Mia Gioielli.',
};
const luogo = encodeURIComponent('Mia Gioielli, Via dell\'Edilizia 106, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent('Via dell\'Edilizia 106, 36100 Vicenza VI')}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/collezioni/', 'Collezioni'], ['/anallergico/', 'Anallergico'], ['/misure/', 'Misure'], ['/rivenditori/', 'Per negozi e piercer'], ['/azienda/', 'Chi siamo']];
