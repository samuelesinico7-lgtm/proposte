// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Galgi', soc: 'Galgi S.r.l.', tipo: 'Electrician', colore: '#0c0d0f', fondata: '1978',
  via: 'Via della Croce 17', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 267297', telUrl: '+390444267297', fax: '', email: 'galgi@galgimpianti.it', piva: '04182380248', whatsapp: '',
  social: [['Facebook', 'https://www.facebook.com/galgimpianti/']] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e Veneto',
  temi: ['Quadri elettrici', 'Power center', 'PLC, HMI e SCADA', 'Automazione industriale', 'Impianti elettrici bordo macchina', 'Cabine MT/BT', 'Impianti elettrici industriali'],
  cosa: 'Quadri elettrici, automazione e impianti a Torri di Quartesolo, Vicenza. Nel settore elettrico dal 1978.',
  cta: 'Richiedi sopralluogo',
  invito: ['Avete uno schema o solo un\'idea?', 'Vanno bene tutti e due. L\'ufficio tecnico parte da lì e vi dice cosa serve.'],
  illustrazioni: 'Il quadro della prima pagina, il quadro interattivo e il capannone sono immagini al computer. Le fotografie sono di Galgi.',
};
const luogo = encodeURIComponent(`Galgi Impianti, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/quadri-elettrici/', 'Quadri elettrici'], ['/impianti/', 'Impianti'], ['/come-lavoriamo/', 'Come lavoriamo'], ['/settori/', 'Settori'], ['/azienda/', 'Azienda']];
