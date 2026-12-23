// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Teknika',
  soc: 'Teknika S.r.l.',
  tipo: 'HardwareStore',
  colore: '#1b4fbf',
  fondata: '2002',
  via: 'Via Lago di Tovel 39',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 378812',
  telUrl: '+390444378812',
  fax: '',
  email: 'info@teknika.biz',
  piva: '03028790248',
  whatsapp: '',
  social: [] as [string, string][],
  orari: 'Lunedì–venerdì, 8.30–12.30 e 14.00–18.00',
  zona: 'Provincia di Vicenza',
  temi: ['Utensileria', 'Abrasivi', 'Antinfortunistica', 'Viteria', 'Arredamento industriale', 'Ferramenta industriale', 'Limitatori di carico Danfos'],
  cosa: 'Forniture industriali e limitatori di carico Danfos ad Altavilla Vicentina, Vicenza.',
  cta: 'Richiedi preventivo',
  invito: ['Vi manca qualcosa in officina?', "Mandateci l'elenco, anche scritto a mano e fotografato. Vi rispondiamo con prezzi e disponibilità."],
  illustrazioni: 'I cassetti e la gru sono illustrazioni 3D e disegni, non fotografie dei prodotti in vendita.',
};
export const danfos = { tel: '0444 370297', telUrl: '+390444370297' };
const luogo = encodeURIComponent(`Teknika, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/prodotti/', 'Prodotti'],
  ['/limitatori-di-carico-danfos/', 'Limitatori Danfos'],
  ['/servizi/', 'Servizi'],
  ['/settori/', 'Settori'],
  ['/azienda/', 'Azienda'],
];

export interface Reparto { id: string; n: string; h1: string; titolo: string; meta: string; testo: string; alt: string; voci: [string, string][]; scegli: [string, string][]; foto: [string, string] }
export const reparti: Reparto[] = [
  { id: 'utensileria', n: 'Utensileria', h1: 'Utensileria industriale a Vicenza', titolo: 'Utensileria industriale, Vicenza | Teknika, Altavilla Vicentina', meta: 'Punte, frese, maschi, chiavi e strumenti di misura per officine. Teknika, utensileria industriale ad Altavilla Vicentina (Vicenza). Consegna in azienda.', testo: "Per forare, filettare, fresare, avvitare e misurare. Dall'utensile per il centro di lavoro alla chiave appesa al banco.", alt: 'Cassetto con punte, frese, chiavi combinate, cacciaviti, chiavi a brugola e calibro',
    voci: [['Foratura', 'Punte in acciaio rapido e in metallo duro, corte, lunghe e con passaggio del refrigerante.'], ['Filettatura', 'Maschi e filiere, scelti in base al materiale e al tipo di foro.'], ['Fresatura', 'Frese a candela e per sgrossatura, finitura e smussi.'], ['Utensili a mano', 'Chiavi, cacciaviti, pinze e chiavi dinamometriche.'], ['Misura', 'Calibri, micrometri e comparatori.'], ['Componenti per stampi', 'Elementi normalizzati per chi costruisce e ripara stampi.']],
    scegli: [['Che materiale lavorate?', 'Alluminio, inox e ghisa vogliono taglienti diversi.'], ['Il foro è cieco o passante?', 'Cambia la direzione in cui deve uscire il truciolo.'], ['Quanti pezzi fate?', 'Un utensile più caro conviene quando dura di più tra un cambio e l’altro.']], foto: ['un utensile al lavoro', 'Punta o fresa in macchina, ferma, con i trucioli ancora sul pezzo.'] },
  { id: 'abrasivi', n: 'Abrasivi', h1: 'Abrasivi per officine a Vicenza', titolo: 'Abrasivi industriali, Vicenza | Teknika, Altavilla Vicentina', meta: 'Dischi da taglio, lamellari, mole, spazzole e carte abrasive per officine e carpenterie. Teknika, Altavilla Vicentina (Vicenza).', testo: 'Per tagliare, sbavare, levigare e lucidare.', alt: 'Cassetto con dischi da taglio, dischi lamellari, spazzola, fogli abrasivi e mole a gambo',
    voci: [['Dischi da taglio e sbavo', 'Per acciaio, inox e alluminio, in più diametri e spessori.'], ['Dischi lamellari', 'Tolgono il cordone di saldatura e lasciano già una buona superficie.'], ['Spazzole', 'Per ruggine, vernice e bave, da montare su smerigliatrice o trapano.'], ['Fogli, rotoli e nastri', 'Con grane dalla sgrossatura alla finitura.'], ['Mole a gambo', 'Per angoli, raggi e punti dove il disco non arriva.']],
    scegli: [['Acciaio o inox?', "Sull'inox servono abrasivi senza ferro, altrimenti poi arrugginisce."], ['Quanto materiale va tolto?', 'Si parte da una grana grossa e si scende un passo alla volta.'], ['Che macchina usate?', 'Diametro, foro e numero di giri devono corrispondere.']], foto: ['una smerigliatura', 'Operatore con guanti e visiera, scintille ferme, sfondo scuro.'] },
  { id: 'antinfortunistica', n: 'Antinfortunistica', h1: 'Antinfortunistica e DPI a Vicenza', titolo: 'Antinfortunistica e DPI, Vicenza | Teknika, Altavilla Vicentina', meta: 'Guanti, occhiali, cuffie, caschi, mascherine e scarpe da lavoro. Teknika, antinfortunistica ad Altavilla Vicentina (Vicenza).', testo: 'Protezioni che le persone indossano davvero, perché sono comode e della taglia giusta.', alt: "Cassetto con casco, cuffie, occhiali, mascherina, tappi per le orecchie e guanti",
    voci: [['Guanti', 'Contro tagli, calore, oli e prodotti chimici.'], ['Occhiali e visiere', 'Per schegge, polvere, spruzzi e saldatura.'], ['Udito', 'Tappi e cuffie, secondo il rumore misurato in reparto.'], ['Respirazione', 'Mascherine e semimaschere con filtri.'], ['Testa e piedi', 'Caschi e scarpe di sicurezza.'], ['Abbigliamento', 'Capi da lavoro, anche ad alta visibilità.']],
    scegli: [['Cosa dice la valutazione dei rischi?', 'Mandateci la parte sui DPI: partiamo da lì.'], ['Quante taglie servono?', 'Una scarpa sbagliata resta nell’armadietto.'], ['Ogni quanto si cambiano?', 'Possiamo aiutarvi a tenere il conto dei consumi.']], foto: ['un operatore attrezzato', 'Persona in reparto con occhiali, guanti e cuffie indossati, che sta lavorando.'] },
  { id: 'viteria', n: 'Viteria', h1: 'Viteria e bulloneria a Vicenza', titolo: 'Viteria e bulloneria, Vicenza | Teknika, Altavilla Vicentina', meta: 'Viti, dadi, rondelle e minuterie in acciaio, inox e ottone per industria e manutenzione. Teknika, Altavilla Vicentina (Vicenza).', testo: 'Viti, dadi e rondelle. Costano poco, ma se mancano si ferma la linea.', alt: 'Cassetto con viti di sei misure, dadi, rondelle e minuterie sfuse',
    voci: [['Viti metriche', 'A testa esagonale, cilindrica, svasata o bombata.'], ['Dadi e rondelle', 'Normali, autobloccanti, dentellate ed elastiche.'], ['Autofilettanti e autoforanti', 'Per lamiera, legno e plastica.'], ['Barre, prigionieri e inserti', 'Quando la vite normale non basta.'], ['Inox e classi alte', 'Per esterni, alimentare e strutture sollecitate.']],
    scegli: [['Che carico tiene?', 'La classe stampata sulla testa dice quanto resiste.'], ['Sta all’esterno?', 'Zincato e inox durano in modo molto diverso.'], ['Quante ne usate al mese?', 'Si può fissare una scorta minima.']], foto: ['lo scaffale della viteria', 'Cassettine piene viste di fronte, con le etichette leggibili.'] },
  { id: 'arredamento-industriale', n: 'Arredo officina', h1: 'Arredamento industriale a Vicenza', titolo: 'Arredamento industriale e banchi da lavoro, Vicenza | Teknika', meta: 'Banchi da lavoro, cassettiere, armadi e scaffalature per officine e magazzini. Teknika, Altavilla Vicentina (Vicenza).', testo: "Banchi, armadi e scaffali per un'officina dove ogni attrezzo ha un posto.", alt: 'Cassetto con modellini di banco da lavoro, armadio, scaffale, carrello e cassettiere',
    voci: [['Banchi da lavoro', 'Fissi o con ruote, con morsa e pannelli porta attrezzi.'], ['Cassettiere e carrelli', 'Con divisori o schiuma sagomata, per vedere subito cosa manca.'], ['Armadi', 'Per attrezzi, documenti e prodotti da tenere sotto chiave.'], ['Scaffalature', 'Per minuterie, cassette e pallet.'], ['Contenitori', 'Cassette impilabili ed etichette.']],
    scegli: [['Quanto pesa quello che ci mettete?', 'La portata si conta per cassetto e per ripiano.'], ['Quanto spazio c’è davanti?', 'Un cassetto aperto occupa quasi un metro.'], ['Chi lo usa?', 'Per più turni, conviene una chiave a testa.']], foto: ['un reparto arredato', 'Banco e cassettiere in un’officina vera di un cliente, in ordine e con le persone al lavoro.'] },
  { id: 'ferramenta-industriale', n: 'Ferramenta', h1: 'Ferramenta industriale a Vicenza', titolo: 'Ferramenta industriale, Vicenza | Teknika, Altavilla Vicentina', meta: 'Serrature, cerniere, ruote, maniglie, catene, molle e golfari per macchine e carpenterie. Teknika, Altavilla Vicentina (Vicenza).', testo: 'I pezzi che chiudono, reggono, scorrono e sollevano.', alt: 'Cassetto con lucchetti, cerniere, ruote, maniglie, catena, molle e golfari',
    voci: [['Chiusure', 'Lucchetti, serrature e chiusure a leva per quadri e carter.'], ['Cerniere e maniglie', 'Per porte, ripari e macchine.'], ['Ruote', 'Fisse, girevoli e con freno.'], ['Sollevamento', 'Catene, golfari e ganci, con la portata indicata.'], ['Molle e minuteria', 'A compressione, a trazione e a tazza.']],
    scegli: [['È per sollevare?', 'Servono pezzi marcati, con portata e certificato.'], ['Che pavimento avete?', 'Una ruota dura rotola meglio, una morbida non lascia segni.'], ['Avete il pezzo vecchio?', 'Una foto con il metro accanto ci basta quasi sempre.']], foto: ['il banco vendita', 'Un cliente che mostra un pezzo da sostituire a chi sta al banco.'] },
];

export interface Limitatore { n: string; tipo: 'fissa' | 'mobile'; min: number; max: number; d1: number; d2: number; peso: string; soglie: string }
export const limitatori: Limitatore[] = [
  { n: 'LC1', tipo: 'fissa', min: 250, max: 1200, d1: 6, d2: 9, peso: '5 kg', soglie: '[da confermare]' },
  { n: 'LC2', tipo: 'fissa', min: 250, max: 2500, d1: 10, d2: 15, peso: '6 kg', soglie: '[da confermare]' },
  { n: 'LC4', tipo: 'fissa', min: 120, max: 4500, d1: 16, d2: 18, peso: '7 kg', soglie: '[da confermare]' },
  { n: 'LC7', tipo: 'fissa', min: 400, max: 8000, d1: 19, d2: 24, peso: '8 kg', soglie: 'fino a 2' },
  { n: 'LC12', tipo: 'fissa', min: 800, max: 15000, d1: 25, d2: 30, peso: '9 kg', soglie: '[da confermare]' },
  { n: 'LCM2', tipo: 'mobile', min: 250, max: 2500, d1: 10, d2: 13, peso: '13 kg', soglie: 'fino a 4' },
  { n: 'LCM5', tipo: 'mobile', min: 250, max: 5000, d1: 14, d2: 18, peso: '17 kg', soglie: 'fino a 4' },
  { n: 'LCM7', tipo: 'mobile', min: 1000, max: 8000, d1: 19, d2: 24, peso: '[da confermare]', soglie: 'fino a 4' },
];
