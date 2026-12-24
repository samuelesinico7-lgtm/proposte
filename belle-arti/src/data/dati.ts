// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Belle Arti', soc: 'Belle Arti S.r.l.', tipo: 'Organization', colore: '#f3f1ed', fondata: '1998',
  via: 'Via del Progresso 36-38', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 564414', telUrl: '+390444564414', fax: '', email: 'bellearti@belle-arti.it', piva: '02681600249', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia ed estero',
  temi: ['Gioielli in argento', 'Zirconi cubici', 'Pietre di sintesi', 'Anelli in argento', 'Collane in argento', 'Gioielli per distributori'],
  cosa: 'Gioielli in argento con zirconi e pietre di sintesi, disegnati a Vicenza dal 1998.',
  cta: 'Richiedi il catalogo',
  invito: ['Sfogliatelo con noi', 'Diteci che negozio avete e quali gioielli vi interessano. Vi mandiamo il catalogo Belle Arti.'],
  illustrazioni: 'Fotografie e disegni dei gioielli vengono dal catalogo dell\'azienda. Il disegno in apertura è ricavato dalla fotografia dell\'anello AN 5430.',
};
const luogo = encodeURIComponent('Belle Arti, Via del Progresso 38, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/catalogo/', 'Catalogo'], ['/incassatura/', 'La lavorazione'], ['/zirconi/', 'Zircone o diamante'], ['/rivenditori/', 'Per i rivenditori'], ['/azienda/', 'Chi siamo']];
