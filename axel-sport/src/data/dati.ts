// Tutti i dati della palestra. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Axel Sport', soc: 'S.S.D. Axel Sport a r.l.', tipo: 'SportsActivityLocation', colore: '#eef0f3', fondata: '1987',
  via: 'Viale dell\'Industria 10', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 960296', telUrl: '+390444960296', fax: '', email: 'info@axelsport.it', piva: '04938220284', whatsapp: '',
  social: [['Facebook', 'https://www.facebook.com/Axelsportvicenza/']] as [string, string][], orari: 'Lunedì – venerdì 7.00 – 22.30, sabato 10.00 – 18.00, domenica chiuso', zona: 'Vicenza',
  temi: ['Karate', 'Kung fu', 'Tai chi chuan', 'Thai boxe', 'Kick boxing', 'MMA', 'Danza latino americana', 'Pole dance', 'Sala pesi'],
  cosa: 'Palestra, arti marziali e danza a Vicenza Ovest, dal 1987.',
  cta: 'Prenota una prova', ctaUrl: '/prova/',
  invito: ['Venite a provare', 'Scegliete il corso e il giorno. Vi diciamo a che ora arrivare e che cosa portare.'],
  illustrazioni: 'Le cinture sono illustrazioni, i colori non indicano il livello dei corsi. Società affiliata A.S.C.',
};
const luogo = encodeURIComponent('Axel Sport, Viale dell\'Industria 10, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/corsi/', 'Corsi'], ['/orari/', 'Orari'], ['/insegnanti/', 'Insegnanti'], ['/sale/', 'Le sale'], ['/prezzi/', 'Prezzi e domande']];
