// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Vicenza Zanzariere', soc: 'Vicenza Zanzariere S.r.l.', tipo: 'HomeAndConstructionBusiness', colore: '#14303f', fondata: '',
  via: 'Via Savona 66', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 583991', telUrl: '+390444583991', fax: '', email: '[e-mail con il vostro dominio, da attivare]', piva: '[P.IVA da confermare]', whatsapp: '[numero da confermare]',
  social: [['Facebook', 'https://www.facebook.com/people/Vicenza-Zanzariere-Srl/100069742606032/']] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e comuni vicini',
  temi: ['Zanzariere su misura', 'Zanzariere per portefinestre', 'Riparazione zanzariere', 'Zanzariere per inferriate'],
  cosa: 'Zanzariere su misura prodotte, montate e riparate a Torri di Quartesolo, Vicenza.',
  cta: 'Preventivo gratuito',
  invito: ['Fotografate la finestra', 'Con una foto e due misure vi diciamo quale zanzariera serve e quanto costa.'],
  illustrazioni: 'La finestra della prima pagina e i disegni delle zanzariere sono immagini al computer, non lavori realizzati dall\'azienda.',
};
const luogo = encodeURIComponent(`Vicenza Zanzariere, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/modelli/', 'Modelli'], ['/quale-zanzariera/', 'Quale scegliere'], ['/riparazioni/', 'Riparazioni'], ['/azienda/', 'Chi siamo']];
