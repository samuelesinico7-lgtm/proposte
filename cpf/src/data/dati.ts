// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'C.P.F. Meccanica',
  soc: 'C.P.F. di Cavallo Carmelo & C. S.r.l.',
  tipo: 'LocalBusiness',
  colore: '#ccd3d6',
  fondata: '1975',
  via: 'Via Vicenza 244/246',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 341806',
  telUrl: '+390444341806',
  fax: '0444 277105',
  email: 'info@cpfmeccanica.com',
  piva: '[P.IVA da confermare]',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Italia ed estero',
  temi: ['Lavorazione corpi valvola', 'Tornitura verticale', 'Alesatura', 'Centri di lavoro CNC', 'Lavorazioni meccaniche pesanti'],
  cosa: 'Lavorazioni meccaniche di corpi valvola a disegno, ad Altavilla Vicentina, Vicenza. Dal 1975.',
  cta: 'Richiedi preventivo',
  invito: ['Avete un disegno?', 'Mandatecelo con materiale e quantità. Vi rispondiamo con prezzo e tempi.'],
  illustrazioni: 'La valvola accanto alla persona è una fotografia di C.P.F. ridimensionata: serve a dare l’idea della grandezza, non è un disegno quotato.',
};
const luogo = encodeURIComponent(`C.P.F. Meccanica, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [
  ['/lavorazioni/', 'Lavorazioni'],
  ['/corpi-valvola/', 'Corpi valvola'],
  ['/officina/', 'Officina'],
  ['/galleria/', 'Galleria'],
  ['/azienda/', 'Azienda'],
];
/** Diametro nominale in pollici e diametro esterno della flangia in millimetri: ASME classe 150 (B16.5 fino a 24", B16.47 serie A oltre). */
export const misure: [number, number][] = [[2, 152], [4, 229], [6, 279], [8, 343], [10, 406], [12, 483], [16, 597], [20, 699], [24, 813], [30, 984], [36, 1168], [42, 1346], [48, 1511]];
/** Nome, nome italiano, a cosa serve la valvola, cosa conta nel corpo. */
export const valvole: [string, string, string, string][] = [
  ['Gate', 'A saracinesca', 'Un cuneo o una lastra scende e chiude il passaggio.', 'Le sedi e le guide del cuneo.'],
  ['Globe', 'A globo', 'Un otturatore si avvicina alla sede e regola la portata.', 'La sede e il suo allineamento con lo stelo.'],
  ['Check', 'Di ritegno', 'Lascia passare il fluido in un solo verso.', 'La sede e il piano del coperchio.'],
  ['Swing check', 'Di ritegno a battente', 'Un disco incernierato si apre con il flusso e si richiude da solo.', 'La sede inclinata e i fori del perno.'],
  ['Control', 'Di regolazione', 'Regola portata o pressione durante il processo.', 'La concentricità fra sede, gabbia e coperchio.'],
  ['Choke', 'Di strozzamento', 'Riduce la pressione, spesso alla testa del pozzo.', 'Gli alloggiamenti delle parti soggette a usura.'],
  ['Top entry', 'Ad accesso dall’alto', 'Si ispeziona senza togliere il corpo dalla linea.', 'La grande apertura superiore e le sedi interne.'],
  ['Trunnion', 'A sfera guidata', 'La sfera è sostenuta sopra e sotto da perni.', 'L’allineamento delle sedi dei perni con quelle delle tenute.'],
  ['Through conduit', 'A passaggio totale', 'Aperta, lascia il foro libero e continuo.', 'La continuità del foro e i piani delle sedi.'],
];
export const marchi = ['Flowserve', 'Valvitalia', 'Tyco Valves & Controls', 'Breda', 'ATV', 'Dafram', 'Fluitek Orsenigo', 'Orion Valves', 'OMS', 'Cesare Bonetti', 'Valland', 'Orton', 'Tecnoweld Italia', 'Della Foglia', 'Firsa', 'Viar Valvole', 'Siderforge'];
