// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'So.Ci.Ma.',
  soc: 'SO.CI.MA. S.r.l.',
  tipo: 'Store',
  colore: '#cf0d15',
  fondata: '1981',
  via: 'Via Lago Maggiore 8',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 370744',
  telUrl: '+390444370744',
  fax: '0444 370748',
  email: 'socima@socima.it',
  piva: '01311380248',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Province di Vicenza e Padova',
  temi: ['Pneumatica', 'Automazione industriale', 'Tecnica del vuoto', 'Cilindri pneumatici', 'Elettrovalvole', 'Strumentazione', 'Profili in alluminio'],
  cosa: 'Pneumatica, automazione e vuoto. Sede ad Altavilla Vicentina, filiale a Ponte San Nicolò (Padova).',
  cta: 'Richiedi preventivo',
  invito: ['Vi serve un pezzo, o un parere?', 'Mandateci il codice o la foto della targhetta. Se il componente non si trova più, cerchiamo quello che lo sostituisce.'],
  illustrazioni: 'La giostra in prima pagina è un disegno. Le fotografie vengono dal sito attuale dell\'azienda.',
};
const luogo = encodeURIComponent(`SO.CI.MA., ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/pneumatica/', 'Pneumatica'],
  ['/automazione/', 'Automazione'],
  ['/vuoto/', 'Vuoto'],
  ['/strumentazione/', 'Strumentazione'],
  ['/strutture/', 'Profili'],
  ['/servizi/', 'Servizi'],
  ['/calcola/', 'Calcola'],
  ['/applicazioni/', 'Applicazioni'],
  ['/azienda/', 'Azienda'],
];

export interface Voce { n: string; f?: string; t: string; d?: [string, string][] }
export interface Gruppo { id: string; n: string; t: string; voci: Voce[] }
export interface Famiglia { id: string; titolo: string; h1: string; testo: string; meta: string; foto: string; alt: string; gruppi: Gruppo[]; invito: string }

export const famiglie: Famiglia[] = [
  {
    id: 'pneumatica', titolo: 'Componenti pneumatici, Vicenza', h1: 'Pneumatica ad Altavilla Vicentina', testo: "Tutto quello che sta tra il compressore e il pezzo che si muove: aria pulita, valvole, cilindri e raccordi.", meta: 'Filtri, riduttori, elettrovalvole, cilindri ISO e raccordi a magazzino. SO.CI.MA., pneumatica ad Altavilla Vicentina (Vicenza) dal 1981.', foto: 'cilindri-iso', alt: 'Sei cilindri pneumatici a norma ISO con profilo in alluminio', invito: 'Quale componente cercate?',
    gruppi: [
      { id: 'aria', n: 'Trattamento aria', t: "Un metro cubo d'aria può contenere fino a 180 milioni di particelle di sporco, più il vapore acqueo. Se entrano nell'impianto, consumano valvole e guarnizioni.", voci: [
        { n: 'Filtri', f: 'filtri', t: "Fermano impurità e scorie. Si mettono all'inizio dell'impianto e dove serve aria più pulita.", d: [['Portata', 'fino a 15.000 l/min'], ['Attacchi', 'da M5 a 2"'], ['Filtrazione', 'da 2 a 50 µm']] },
        { n: 'Riduttori', f: 'riduttori', t: 'Decidono la pressione di lavoro e la tengono stabile. A manopola, elettronici o pilotati ad aria.', d: [['Portata', 'fino a 18.000 l/min'], ['Attacchi', 'da M5 a 2"']] },
        { n: 'Regolatori di precisione', f: 'precisione', t: "Si montano vicino all'attuatore, quando la pressione deve restare esatta.", d: [['Portata', 'da 200 a 6.000 l/min'], ['Attacchi', 'da 1/8 a 1/2']] },
        { n: 'Manometri', f: 'manometri', t: 'A molla di Bourdon, in glicerina o digitali.', d: [['Diametro', 'da 20 a 250 mm'], ['Fondo scala', 'da 0,5 mbar a 7.000 bar']] },
        { n: 'Moltiplicatori di pressione', f: 'moltiplicatori', t: 'Danno più spinta senza passare a un cilindro più grande. Aria-aria o aria-olio.', d: [['Rapporto', 'fino a 1:4'], ['Portata', 'fino a 2.000 l/min']] },
        { n: 'Essiccatori', f: 'essiccatori', t: "Tolgono la condensa tra compressore e serbatoio. A ciclo frigorifero, a membrana o ad assorbimento.", d: [['Portata', 'da 160 a 13.000 l/min'], ['Attacchi', 'da 3/8 a 2"']] },
        { n: 'Avviamento progressivo', f: 'avviamento', t: "Fanno entrare l'aria poco per volta, così all'accensione nulla scatta all'improvviso.", d: [['Portata', 'fino a 2.000 l/min'], ['Attacchi', 'da 1/4 a 1"']] },
        { n: 'Filtri disoleatori', t: "Separano l'olio dall'aria quando rovinerebbe la lavorazione.", d: [['Portata', 'da 200 a 12.000 l/min'], ['Filtrazione', 'fino a 0,01 µm']] },
        { n: 'Chiller', f: 'chiller', t: 'Tengono a temperatura costante laser, stampi e altri dispositivi che scaldano.', d: [['Potenza', 'da 1.000 a 5.000 W']] },
      ] },
      { id: 'valvole', n: 'Valvole ed elettrovalvole', t: "La valvola decide dove va l'aria. Si sceglie per numero di vie, di posizioni e per come viene comandata.", voci: [
        { n: 'Elettrovalvole singole', f: 'ev-singole', t: 'Da montare da sole o su sottobasi. Con bobine in varie tensioni, anche a norma UL-CSA.', d: [['Taglie', 'da M3 a 1"'], ['Tensioni', '12, 24 VDC; 24, 110, 220 VAC']] },
        { n: 'Elettrovalvole modulari e seriali', f: 'ev-modulari', t: 'Un solo cavo per tutta la batteria, comandato dal PLC. Protocolli Profibus, Profinet, DeviceNet, CANopen e altri.', d: [['Consumo', 'fino a 0,35 W']] },
        { n: 'Alta frequenza', f: 'ev-frequenza', t: 'Per cicli molto rapidi: non hanno attriti interni.' },
        { n: 'Comando manuale', f: 'v-manuali', t: 'A leva, pulsante, pedale o tiretto.' },
        { n: 'Comando meccanico', f: 'v-meccaniche', t: 'Le aziona la macchina, con rullo, tasto, puntale o antenna.' },
        { n: 'Comando pneumatico', f: 'v-pneumatiche', t: 'A 2, 3 o 5 vie, dove la corrente elettrica non si può usare.' },
        { n: 'Unidirezionali', f: 'v-ritegno', t: 'In ottone nichelato o acciaio inox, anche a disegno.', d: [['Attacchi', 'da M5 a 4"'], ['Apertura', 'da 0,03 bar']] },
      ] },
      { id: 'cilindri', n: 'Cilindri e attuatori', t: "Trasformano l'aria in movimento, in linea o in rotazione. Quelli a norma ISO si sostituiscono tra marche diverse.", voci: [
        { n: 'Cilindri ISO', f: 'cilindri-iso', t: 'Le misure di fissaggio seguono la norma: il ricambio monta sugli stessi fori.', d: [['Diametri', 'da 8 a 320 mm'], ['Corse', 'da 5 a 2.400 mm']] },
        { n: 'Corsa breve e compatti', f: 'cilindri-brevi', t: 'Per spazi stretti e bloccaggi.', d: [['Diametri', 'da 12 a 200 mm'], ['Corse', 'da 5 a 300 mm']] },
        { n: 'Guidati', f: 'cilindri-guidati', t: 'Con le guide già dentro al corpo, per carichi di lato.', d: [['Diametri', 'da 6 a 100 mm'], ['Corse', 'da 5 a 400 mm']] },
        { n: 'Aste gemellate', f: 'cilindri-gemelli', t: 'Due o tre steli, così il carico non gira.', d: [['Diametri', 'da 25 a 100 mm']] },
        { n: 'Con blocco meccanico', f: 'cilindri-blocco', t: 'Lo stelo si ferma in qualunque punto e resta lì anche a pieno carico.', d: [['Diametri', 'da 16 a 250 mm'], ['Corse', 'da 15 a 2.400 mm']] },
        { n: 'Cilindri a disegno', f: 'cilindri-disegno', t: 'Quando il mercato non ha quello giusto, lo facciamo fare sulle vostre misure.' },
        { n: 'Controllo pneumoidraulico', f: 'pneumoidraulica', t: "Un cilindro a olio accanto a quello ad aria: velocità regolare e arresto in ogni punto." },
      ] },
      { id: 'raccordi', n: 'Raccordi e tubi', t: 'Il raccordo dipende dal tubo, dalla pressione e da quanto spesso va smontato.', voci: [
        { n: 'Innesto rapido', f: 'r-rapidi', t: 'Il tubo si infila a mano. Anche con certificazione FDA, e per alta pressione fino a 250 bar.', d: [['Filetti', 'da M3 a 1/2'], ['Tubi', 'da 3 a 16 mm']] },
        { n: 'Standard', f: 'r-standard', t: 'Nippli, gomiti, riduzioni e silenziatori in ottone, inox, nylon o polipropilene.', d: [['Filetti', 'da M5 a 2"']] },
        { n: 'A calzamento', f: 'r-calzamento', t: 'Il tubo è fermato da un dado esterno.', d: [['Filetti', 'da M5 a 3/4'], ['Tubi', 'da 4 a 15 mm']] },
        { n: 'A ogiva', f: 'r-ogiva', t: 'Per tubi in rame o alluminio, anche in idraulica.', d: [['Filetti', 'da 1/8 a 1/2'], ['Tubi', 'da 6 a 15 mm']] },
        { n: 'Tubi', f: 'tubi', t: 'Nylon, poliuretano, polietilene e rilsan.' },
      ] },
    ],
  },
  {
    id: 'automazione', titolo: 'Automazione industriale, Vicenza', h1: 'Automazione industriale ad Altavilla Vicentina', testo: "Attuatori elettrici, sistemi seriali e gruppi pressanti, quando la macchina deve fermarsi nel punto giusto e dirvi cosa sta facendo.", meta: 'Attuatori elettrici, sistemi seriali e gruppi pressanti con controllo di forza. SO.CI.MA., automazione industriale ad Altavilla Vicentina (Vicenza).', foto: 'ev-modulari', alt: 'Batterie di elettrovalvole modulari con collegamento seriale', invito: 'State progettando una macchina?',
    gruppi: [{ id: 'gamma', n: 'La gamma', t: "Con l'aria si va da un estremo all'altro. Con l'elettrico ci si ferma dove si vuole.", voci: [
      { n: 'Attuatori elettrici', f: 'elettrico', t: 'Il motore sostituisce l\'aria: consumano meno, si riprogrammano e ripetono la stessa posizione. Lineari, rotanti e pinze.' },
      { n: 'Sistemi seriali', f: 'ev-modulari', t: 'Un cavo unico porta tutti i segnali tra PLC, valvole e sensori. Meno fili, meno errori di cablaggio.' },
      { n: 'Gruppi pressanti e controllo', f: 'pressa', t: 'Per piantare, rivettare o marcare controllando la spinta. [Gamma e forze da confermare]' },
    ] }],
  },
  {
    id: 'vuoto', titolo: 'Tecnica del vuoto, Vicenza', h1: 'Tecnica del vuoto ad Altavilla Vicentina', testo: 'Per prendere, spostare e trattenere pezzi senza stringerli: lastre, scatole, vetro, sacchetti.', meta: 'Ventose, generatori di vuoto, pompe, soffianti e vuotometri. SO.CI.MA., tecnica del vuoto ad Altavilla Vicentina (Vicenza).', foto: 'espositori', alt: 'Espositori con ventose, pompe e componenti nella sede di Altavilla Vicentina', invito: 'Cosa dovete sollevare?',
    gruppi: [{ id: 'gamma', n: 'La gamma', t: 'Per scegliere una ventosa contano peso, superficie e quanto in fretta si muove il pezzo.', voci: [
      { n: 'Ventose e portaventose', t: 'La forma cambia con il pezzo: piatte per le lamiere, a soffietto per ciò che non è piano.' },
      { n: 'Generatori di vuoto', t: "Creano il vuoto dall'aria compressa, senza motore. Si accendono solo quando servono." },
      { n: 'Pompe', t: 'Per un vuoto continuo e più profondo, con grandi volumi.' },
      { n: 'Soffianti', t: 'Tanta aria a bassa pressione, per aspirare o soffiare.' },
      { n: 'Valvole ed elettrovalvole', t: 'Aprono e chiudono il vuoto. Il soffio di rilascio stacca il pezzo in tempo.' },
      { n: 'Vuotometri e vacuostati', t: 'Dicono se il pezzo è preso davvero, prima che la macchina si muova.' },
      { n: 'Tubi, raccordi e filtri', t: 'Il filtro protegge la pompa dalla polvere aspirata.' },
    ] }],
  },
  {
    id: 'strumentazione', titolo: 'Strumentazione industriale, Vicenza', h1: 'Strumentazione industriale ad Altavilla Vicentina', testo: 'Strumenti per misurare e valvole per comandare acqua, vapore, gas e altri fluidi.', meta: 'Manometri, sensori, valvole per fluidi, pompe pneumatiche e posizionatori. SO.CI.MA., strumentazione ad Altavilla Vicentina (Vicenza).', foto: 'manometri', alt: 'Manometri di diverse misure e scale', invito: 'Cosa dovete misurare?',
    gruppi: [{ id: 'gamma', n: 'La gamma', t: 'Diteci fluido, pressione e temperatura: sono i tre dati che decidono il materiale.', voci: [
      { n: 'Strumenti di misura', f: 'manometri', t: 'Pressione, temperatura e portata, da leggere sul posto o da mandare al quadro.' },
      { n: 'Valvole per fluidi', f: 'v-sicurezza', t: 'Valvole ed elettrovalvole per acqua, vapore e gas.' },
      { n: 'Pompe pneumatiche', t: 'Travasano liquidi usando solo aria compressa, senza motore elettrico.' },
      { n: 'Sensori', t: 'Rilevano un pezzo, un livello o la fine di una corsa.' },
      { n: 'Filtri', t: 'Per liquidi e gas di processo.' },
      { n: 'Posizionatori', t: "Portano una valvola all'apertura richiesta e ce la tengono." },
      { n: 'Alta pressione', t: 'Raccordi, tubi e valvole per impianti oltre le pressioni comuni. [Valori da confermare]' },
    ] }],
  },
  {
    id: 'strutture', titolo: 'Profili in alluminio e protezioni, Vicenza', h1: 'Profili in alluminio ad Altavilla Vicentina', testo: "Per costruire telai, banchi e ripari senza saldare, e per portare l'aria dove serve.", meta: 'Profili in alluminio, protezioni perimetrali, trasporto lineare e impianti di distribuzione aria. SO.CI.MA., Altavilla Vicentina (Vicenza).', foto: 'profili', alt: 'Barre di profilo in alluminio sugli scaffali del magazzino', invito: 'Avete già un disegno?',
    gruppi: [{ id: 'gamma', n: 'La gamma', t: 'I profili si tagliano a misura e si montano con le viti. Se la macchina cambia, si smontano e si riusano.', voci: [
      { n: 'Profili in alluminio', f: 'profili', t: 'Barre in molte sezioni, tenute a magazzino, con giunti e accessori.' },
      { n: 'Protezioni perimetrali', t: 'Ripari attorno alle macchine, con porte e pannelli.' },
      { n: 'Trasporto lineare', t: 'Guide e nastri per spostare i pezzi da una stazione all\'altra.' },
      { n: 'Impianti di distribuzione', t: 'Reti per aria, azoto, vuoto e liquidi. Un diametro giusto evita perdite di pressione in fondo al capannone.' },
    ] }],
  },
];
