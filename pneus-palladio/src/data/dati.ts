// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare prima di pubblicare.
export const ditta = {
  nome: 'Pneus Palladio', soc: 'Pneus Palladio S.r.l.', tipo: 'AutoRepair', colore: '#d8121a', fondata: '1943',
  via: 'Viale dell\'Industria 31', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 348565', telUrl: '+390444348565', fax: '', email: 'info@pneuspalladio.it', piva: '03312200243', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e provincia',
  temi: ['Gommista', 'Cambio gomme', 'Revisione auto', 'Autofficina', 'Sanificazione abitacolo', 'Pellicole vetri auto'],
  cosa: 'Gommista e autofficina a Vicenza dal 1943. Pneumatici, meccanica, revisioni.',
  cta: 'Prenota', ctaUrl: '/prenota/',
  invito: ['Quando vi serve l\'auto?', 'Diteci targa, lavoro e giorno. Vi richiamiamo per confermare l\'ora.'],
  illustrazioni: 'Lo pneumatico e i disegni sono illustrazioni, non fotografie dell\'officina o di un modello in vendita.',
};
const luogo = encodeURIComponent('Pneus Palladio, Viale dell\'Industria 31, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${luogo}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/pneumatici/', 'Pneumatici'], ['/meccanica/', 'Meccanica'], ['/revisioni/', 'Revisioni'], ['/abitacolo/', 'Abitacolo e vetri'], ['/azienda/', 'Chi siamo']];
