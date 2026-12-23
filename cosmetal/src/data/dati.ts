// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Cos.Metal',
  soc: 'Cos.Metal S.r.l.',
  tipo: 'HomeAndConstructionBusiness',
  colore: '#15171c',
  fondata: '1977',
  via: 'Via Lago di Levico 16',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 574194',
  telUrl: '+390444574194',
  fax: '',
  email: 'info@cos-metal.eu',
  piva: '00579830241',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Provincia di Vicenza',
  temi: ['Serramenti in alluminio', 'Cancelli', 'Recinzioni', 'Ringhiere', 'Inferriate', 'Basculanti', 'Carpenteria metallica', 'Pannelli tagliati al laser'],
  cosa: 'Serramenti in alluminio, cancelli, recinzioni e carpenteria ad Altavilla Vicentina, Vicenza.',
  cta: 'Richiedi preventivo',
  invito: ['Avete un ingresso da rifare?', 'Mandateci una foto e la larghezza. Poi veniamo a vedere, misuriamo e vi facciamo una proposta.'],
  illustrazioni: "La casa e i particolari sono ricostruzioni 3D, non fotografie di lavori dell'azienda.",
};
const luogo = encodeURIComponent(`Cos.Metal, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/cancelli-e-recinzioni/', 'Cancelli'],
  ['/serramenti/', 'Serramenti'],
  ['/ringhiere-inferriate-basculanti/', 'Ringhiere'],
  ['/disegna/', 'Disegna un pannello'],
  ['/progettazione/', 'Come lavoriamo'],
  ['/realizzazioni/', 'Realizzazioni'],
  ['/profilo-aziendale/', 'Azienda'],
];

export const motivi: [string, string][] = [['foglie', 'Foglie'], ['cerchi', 'Cerchi'], ['canne', 'Canne'], ['rombi', 'Rombi'], ['rami', 'Rami']];

/** I punti della casa: posizione in percentuale sull'immagine. */
export const punti = [
  { x: 72, y: 62, n: 'Cancello scorrevole', t: 'Telaio in acciaio e pannelli tagliati al laser.', h: '/cancelli-e-recinzioni/' },
  { x: 33, y: 55, n: 'Serramenti in alluminio', t: 'Profili sottili, vetri grandi.', h: '/serramenti/' },
  { x: 56, y: 37, n: 'Ringhiera', t: 'Lo stesso taglio laser, a misura del terrazzo.', h: '/ringhiere-inferriate-basculanti/#ringhiere' },
  { x: 54, y: 55.5, n: 'Basculante', t: 'Rivestito in tinta legno.', h: '/ringhiere-inferriate-basculanti/#basculanti' },
  { x: 18, y: 70, n: 'Recinzione', t: 'Muretto e pannelli dello stesso disegno.', h: '/cancelli-e-recinzioni/' },
];
