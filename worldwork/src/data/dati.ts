// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'World Work',
  soc: 'World Work S.r.l.',
  tipo: 'MedicalBusiness',
  colore: '#17301f',
  fondata: '',
  via: 'Via del Progresso 47',
  cap: '36054',
  citta: 'Montebello Vicentino',
  prov: 'VI',
  tel: '0444 574297',
  telUrl: '+390444574297',
  fax: '0444 370543',
  email: 'info@worldwork.it',
  piva: '01679460244',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Italia ed estero',
  temi: ['Aspirasaliva monouso', 'Cannule aspirasaliva', 'Amalgama dentale', 'Dispositivi medici per odontoiatria'],
  cosa: 'Aspirasaliva monouso per odontoiatria, prodotti a Montebello Vicentino, Vicenza.',
  cta: 'Richiedi preventivo',
  invito: ['Volete provarli in studio?', 'Diteci colore, lunghezza e quantità. Vi rispondiamo con prezzo e tempi di consegna.'],
  illustrazioni: 'La cannula che si piega è un disegno animato: colori e proporzioni sono indicativi. Sito riservato agli operatori del settore dentale.',
};
const luogo = encodeURIComponent(`World Work, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [
  ['/aspirasaliva/', 'Aspirasaliva'],
  ['/amalgama-dentale/', 'Amalgama'],
  ['/distributori/', 'Distributori'],
  ['/qualita/', 'Qualità'],
  ['/azienda/', 'Azienda'],
];
/** Colori visti nelle fotografie. I nomi sono descrittivi: quelli commerciali li dà l'azienda. */
export const colori: [string, string][] = [['Verde lime', '#8fcf5f'], ['Giallo', '#dcd93f'], ['Arancio', '#f29a56'], ['Rosso', '#e23a50'], ['Rosa', '#f08aa6'], ['Viola', '#8d63b4'], ['Blu', '#3e55b8'], ['Celeste', '#76add8'], ['Verde acqua', '#3fbd9c'], ['Trasparente', '#c9d6d8']];
const P = 'https://www.worldwork.it/';
export const documenti: [string, string, string][] = [
  ['ISO 13485', 'Sistema di gestione per la qualità dei dispositivi medici', P + 'wp-content/uploads/2026/06/ICIM-13485scad.13.04.2029_WORLD-WORK-S.R.L.pdf'],
  ['ISO 9001', 'Sistema di gestione per la qualità', P + 'wp-content/uploads/2026/06/ICIM-9001_scad.13.04.2029-WORLD-WORK-S.R.L.pdf'],
  ['ISO 14001', 'Sistema di gestione ambientale', P + 'wp-content/uploads/2026/06/ISO-14001-052019-00-WORLD-WORK-S.R.L.pdf'],
  ['MDR 2017/745', 'Certificato 0425-MDR-030015-00, regolamento europeo sui dispositivi medici', P + 'wp-content/uploads/2023/03/World_Work_Certificato_0425-MDR-030015-00.pdf'],
  ['Politica qualità e ambiente', 'Gli impegni dell’azienda, edizione 2026', P + 'wp-content/uploads/2026/02/WorldWork_SG02_REV.08_Politica-per-la-qualita-e-ambiente2026_ITA.pdf'],
  ['Istruzioni per l’uso', 'In tutte le lingue', P + 'pdf/Instruction-for-use_all-languages.pdf'],
];
