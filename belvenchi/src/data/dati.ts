// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Belvenchi', soc: 'OGI2 S.n.c. (Belvenchi)', tipo: 'Organization', colore: '#24140d', fondata: '',
  via: 'Via Vecchia Ferriera 50', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 565452', telUrl: '+390444565452', fax: '', email: 'info@belvenchi.it', piva: '02716680240', whatsapp: '',
  social: [['Facebook', 'https://www.facebook.com/belvenchi'], ['Instagram', 'https://www.instagram.com/belvenchijewels']] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia ed estero',
  temi: ['Manifattura orafa', 'Gioielli in oro 18 kt', 'Gioielli in oro rosa e bronzo', 'Finitura satinata effetto seta', 'Gioielli con diamanti'],
  cosa: 'Manifattura orafa a Vicenza. Gioielli in oro 18 kt fatti a mano, con finitura effetto seta.',
  cta: 'Richiedi il catalogo',
  invito: ['Vi mandiamo il catalogo', 'È riservato a gioiellerie, distributori e marchi. Diteci chi siete e cosa cercate.'],
  illustrazioni: 'Le superfici d\'oro e l\'anello sono illustrazioni digitali, non fotografie dei gioielli Belvenchi.',
};
const luogo = encodeURIComponent('Belvenchi, Via Vecchia Ferriera 50, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/collezioni/', 'Collezioni'], ['/lavorazioni/', 'La manifattura'], ['/buyer/', 'Per i buyer'], ['/azienda/', 'Chi siamo']];
