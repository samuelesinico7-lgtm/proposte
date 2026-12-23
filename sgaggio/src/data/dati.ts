// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Sgaggio Rappresentanze',
  soc: 'Sgaggio Rappresentanze',
  tipo: 'LocalBusiness',
  colore: '#f05423',
  fondata: '1960',
  via: 'Via Lago Maggiore 10',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 370034',
  telUrl: '+390444370034',
  fax: '0444 370601',
  email: 'info@sgaggio.it',
  piva: '03795820244',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Veneto',
  temi: ['Presse a iniezione full electric', 'Robot cartesiani', 'Refrigerazione industriale', 'Deumidificazione e dosaggio', 'Soffiatrici', 'Nastri trasportatori', 'Linee di estrusione'],
  cosa: 'Macchine per materie plastiche ad Altavilla Vicentina, Vicenza. Dal 1960.',
  cta: 'Richiedi preventivo',
  invito: ['Diteci che pezzo dovete fare', 'Materiale, misure e quantità bastano per iniziare. Vi diciamo quali macchine servono e quali no.'],
  illustrazioni: 'Le fotografie delle macchine sono dei costruttori rappresentati.',
};
const luogo = encodeURIComponent(`Sgaggio Rappresentanze, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/macchine/', 'Macchine'],
  ['/presse-a-iniezione-toyo/', 'Presse'],
  ['/assistenza/', 'Assistenza'],
  ['/settori/', 'Settori'],
  ['/usato/', 'Usato'],
  ['/azienda/', 'Azienda'],
];

/** Presse TOYO fotografate, per classe di forza di chiusura in tonnellate. La gamma arriva a 1300 t. */
export const presse = [50, 80, 100, 130, 180, 230, 280, 350, 450, 550, 680, 850, 1000];

export interface Marca { id: string; n: string; logo: string; cosa: string; h1: string; titolo: string; meta: string; testo: string; sito: string; foto: string; alt: string; voci: [string, string][]; galleria: [string, string][]; chiedere: string[] }
export const marche: Marca[] = [
  { id: 'presse-a-iniezione-toyo', n: 'TOYO', logo: 'l-toyo', cosa: 'Presse a iniezione', h1: 'Presse a iniezione full electric TOYO', titolo: 'Presse a iniezione full electric TOYO, Vicenza | Sgaggio', meta: 'Presse a iniezione elettriche TOYO da 50 a 1300 tonnellate. Calcolate la forza di chiusura del vostro pezzo. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Costruite in Giappone, da 50 a 1300 tonnellate. Precise, veloci e ripetibili, con un importante risparmio di energia.', sito: 'https://www.toyo-mm.co.jp', foto: 'si-180', alt: 'Pressa a iniezione elettrica TOYO Si-180-6s',
    voci: [['Tutta elettrica', "Ogni movimento ha il suo motore. L'energia si consuma quando la macchina si muove."], ['Ripetibile', 'Il controllo di processo tiene uguali il primo pezzo e quelli che seguono.'], ['Per il packaging spinto', 'Soluzioni specifiche per pareti sottili e cicli veloci.'], ['Per il medicale', 'Soluzioni specifiche per chi stampa componenti medicali.']], galleria: [['si-50', 'TOYO Si-50-6s'], ['si-230', 'TOYO Si-230-6s'], ['si-450', 'TOYO Si-450-6s'], ['si-1000', 'TOYO Si-1000-6s']],
    chiedere: ['Disegno o foto del pezzo', 'Materiale e peso della stampata', 'Numero di impronte', "Misure dello stampo, se c'è già"] },
  { id: 'robot-star', n: 'Star Automation', logo: 'l-star', cosa: 'Robot e automazioni', h1: 'Robot cartesiani e isole Star Automation', titolo: 'Robot cartesiani per presse, Vicenza | Star Automation, Sgaggio', meta: 'Robot cartesiani, manipolatori per materozze, carico inserti e IML Star Automation Europe. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Tolgono il pezzo dallo stampo, caricano inserti ed etichette e lo posano dove serve. I robot sono costruiti in Giappone.', sito: 'https://www.star-europe.com', foto: 'star-1', alt: 'Robot cartesiano Star Automation serie HW',
    voci: [['Robot cartesiani', 'Per prelevare i pezzi dalla pressa e depositarli in ordine.'], ['Preleva materozze', 'Manipolatori semplici, per separare subito lo scarto.'], ['Inserti ed etichette', "Sistemi di carico inserti e IML, l'etichetta messa direttamente nello stampo."], ['Side entry', 'Robot ultraveloci che entrano di lato, per il packaging.'], ['Mani di presa', 'Progettate e costruite sul pezzo, con i loro componenti.'], ['Isole complete', 'Pressa, robot e nastri che lavorano come una macchina sola.']], galleria: [['star-2', 'Robot cartesiano ZXW-1000VI'], ['star-3', 'Manipolatore preleva materozze'], ['star-5', 'Robot cartesiano serie Esw'], ['star-isola', 'Isola automatizzata, disegno del costruttore']],
    chiedere: ['Modello e tonnellaggio della pressa', 'Peso e foto del pezzo', 'Tempo di ciclo', 'Altezza libera del capannone'] },
  { id: 'refrigerazione-eurochiller', n: 'Eurochiller', logo: 'l-euro', cosa: 'Freddo e temperatura', h1: 'Refrigeratori e termoregolatori Eurochiller', titolo: 'Chiller e termoregolatori industriali, Vicenza | Eurochiller, Sgaggio', meta: 'Chiller, dry cooler, free cooling e termoregolatori Eurochiller per lo stampaggio della plastica. Sgaggio, Altavilla Vicentina (Vicenza).', testo: "Un pezzo esce bene quando lo stampo ha la temperatura giusta. Eurochiller costruisce le macchine che la tengono ferma.", sito: 'https://www.eurochiller.com', foto: 'euro-1', alt: 'Chiller Eurochiller NAX-S 560',
    voci: [['Chiller', 'Anche adiabatici, o ibridi con free cooling integrato.'], ['Dry cooler', "Raffreddano con l'aria esterna. Ci sono anche adiabatici e autodrenanti."], ['Termorefrigeratori', 'Scaldano e raffreddano lo stampo con una macchina sola.'], ['Aria', "Chiller per il raffreddamento dell'aria e deumidificatori."], ['Impianti centralizzati', 'Autoadattivi, progettati sul reparto.']], galleria: [['euro-3', 'Termorefrigeratore Flex'], ['euro-5', 'Dry cooler adiabatico ADy-nax'], ['euro-7', 'Gruppo di raffreddamento modulare'], ['euro-6', 'Termoregolatore Starty']],
    chiedere: ['Quante presse e di che tonnellaggio', 'Temperature che vi servono', 'Impianto attuale e sua età', "Spazio disponibile, dentro e fuori"] },
  { id: 'ausiliari-vismec', n: 'Vismec', logo: 'l-vismec', cosa: 'Trasporto e dosaggio', h1: 'Deumidificatori, dosatori e granulatori Vismec', titolo: 'Deumidificatori e dosatori per plastica, Vicenza | Vismec, Sgaggio', meta: 'Trasporto pneumatico, deumidificatori, dosatori gravimetrici e granulatori Vismec. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Tutto quello che succede al granulo prima della pressa, e allo scarto dopo.', sito: 'https://www.vismec.com', foto: 'vis-1', alt: 'Deumidificatore Vismec con tramoggia',
    voci: [['Trasporto', 'Impianti pneumatici con centraline automatiche, che pesano e controllano i flussi.'], ['Deumidificazione', 'A ruota, con dew point costante e consumi minimi, oppure sotto vuoto.'], ['Dosaggio', 'Volumetrico o gravimetrico, per usare solo il master che serve.'], ['Granulazione', 'A bordo macchina e a bassa velocità: meno polvere e meno rumore.'], ['Logistica di reparto', 'Stoccaggio dei granuli, svuota big bag e sweeper per octabin.'], ['Pulizia e camera bianca', 'Deoliatori, depolverizzatori e soluzioni dedicate.']], galleria: [['vis-2', 'Dosatore gravimetrico'], ['vis-5', 'Granulatore a bordo macchina'], ['vis-6', 'Svuota big bag'], ['vis-4', 'Miscelatori']],
    chiedere: ['Materiali che lavorate', 'Chili all’ora per ogni macchina', 'Come arriva il granulo: sacchi, octabin, silo', 'Percentuale di macinato'] },
  { id: 'soffiatrici-magic', n: 'Magic MP', logo: 'l-magic', cosa: 'Soffiatrici', h1: 'Soffiatrici full electric Magic MP', titolo: 'Soffiatrici full electric per flaconi, Vicenza | Magic MP, Sgaggio', meta: 'Soffiatrici elettriche Magic MP per flaconi da 100 ml a 50 litri, mono e multistrato. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Per flaconi e taniche da 100 millilitri a 50 litri. Magic MP costruisce in Italia da 60 anni ed è tra i pionieri del soffiaggio elettrico.', sito: 'https://www.magicmp.it', foto: 'magic-2', alt: 'Soffiatrice full electric Magic MP',
    voci: [['Estrusione continua', 'Mono e multistrato, da 100 ml a 50 litri.'], ['Fino a 60 tonnellate', 'Di forza di chiusura, sempre tutta elettrica.'], ['Inietto-soffiaggio', 'Soffiatrici monostadio per inietto-soffiaggio e inietto-stiro-soffiaggio.']], galleria: [['magic-1', 'Soffiatrice a estrusione continua'], ['magic-4', 'Soffiatrice Magic MP'], ['magic-5', 'Flaconi in uscita dallo stampo'], ['magic-6', 'Soffiatrice Magic MP, vista frontale']],
    chiedere: ['Volume e peso del flacone', 'Materiale e numero di strati', "Pezzi all'ora", 'Tipo di collo e tappo'] },
  { id: 'nastri-mass', n: 'MASS International', logo: 'l-mass', cosa: 'Nastri trasportatori', h1: 'Nastri trasportatori MASS International', titolo: 'Nastri trasportatori per stampaggio, Vicenza | MASS, Sgaggio', meta: 'Nastri piani, curvi, inclinati e snodati, separatori di materozze e tavole rotanti MASS International. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Portano i pezzi fuori dalla pressa, li separano dallo scarto, li pesano e li mettono in scatola.', sito: 'https://massinternational.it', foto: 'mass-1', alt: 'Nastro trasportatore piano con protezioni, MASS International',
    voci: [['Nastri', 'Piani, curvi, inclinati e snodati, standard o su misura.'], ['Protezioni integrate', 'Per lavorare accanto ai robot in sicurezza.'], ['Pesatura', 'Nastri su cella di carico.'], ['Separatori', 'Dividono i pezzi dalle materozze.'], ['Tavole rotanti', 'Per scatole e sacchi, con scivoli rotanti.'], ['Granuli', 'Soluzioni per stoccarli e miscelarli.']], galleria: [['mass-2', 'Nastro inclinato'], ['mass-3', 'Nastri su più livelli'], ['mass-4', 'Tavole rotanti per scatole e sacchi'], ['mass-5', 'Miscelatore per granuli']],
    chiedere: ['Misura e peso dei pezzi', "Altezza di carico e scarico", "Spazio attorno alla pressa", 'Dove finiscono i pezzi: scatole, sacchi, cassoni'] },
  { id: 'estrusori-bausano', n: 'Bausano', logo: 'l-bausano', cosa: 'Estrusione', h1: 'Linee di estrusione e granulazione Bausano', titolo: 'Estrusori per tubi e profili, Vicenza | Bausano, Sgaggio', meta: 'Estrusori monovite e bivite Bausano, linee per tubi, profili, granulazione, medicale e WPC. Sgaggio, Altavilla Vicentina (Vicenza).', testo: 'Estrusori monovite e bivite costruiti in Italia, con 70 anni di storia.', sito: 'https://www.bausano.com', foto: 'bau-1', alt: 'Estrusore Bausano E-GO',
    voci: [['Tubi e profili', 'Linee complete di estrusione.'], ['Granulazione', 'Per PVC, PP, PE, PC, PMMA, ABS, EVA, POM, TPU e biopolimeri.'], ['Medicale', 'Linee specifiche per applicazioni medicali.'], ['WPC', 'Il composito di legno e plastica, per pavimenti da esterno e simili.']], galleria: [['bau-3', 'Tubi in polietilene'], ['bau-4', 'Profili in PVC'], ['bau-5', 'Doghe in WPC'], ['bau-2', 'Linea di estrusione']],
    chiedere: ['Sezione del tubo o del profilo', 'Materiale e ricetta', "Chili all'ora", 'Linea nuova o sostituzione'] },
];

/** Reparti tipo: [cosa fa, foto, marca, spiegazione]. `prima` indica dopo quale stazione il granulo diventa pezzo. */
export const linee: { id: string; n: string; pezzo: number; st: [string, string, string, string][] }[] = [
  { id: 'iniezione', n: 'Iniezione', pezzo: 2, st: [['Asciuga', 'vis-1', 'ausiliari-vismec', "Toglie l'umidità dal granulo."], ['Dosa', 'vis-2', 'ausiliari-vismec', 'Pesa base, colore e macinato.'], ['Stampa', 'si-180', 'presse-a-iniezione-toyo', 'Da 50 a 1300 tonnellate.'], ['Raffredda', 'euro-3', 'refrigerazione-eurochiller', 'Tiene lo stampo alla sua temperatura.'], ['Preleva', 'star-1', 'robot-star', 'Prende il pezzo e lo posa.'], ['Trasporta', 'mass-2t', 'nastri-mass', 'Porta i pezzi verso le scatole.'], ['Recupera', 'vis-5', 'ausiliari-vismec', 'Macina le materozze.']] },
  { id: 'soffiaggio', n: 'Soffiaggio', pezzo: 2, st: [['Svuota', 'vis-6', 'ausiliari-vismec', 'Scarica il granulo dal big bag.'], ['Dosa', 'vis-2', 'ausiliari-vismec', 'Pesa base, colore e macinato.'], ['Soffia', 'magic-2', 'soffiatrici-magic', 'Flaconi da 100 ml a 50 litri.'], ['Raffredda', 'euro-5', 'refrigerazione-eurochiller', 'Toglie calore allo stampo.'], ['Trasporta', 'mass-1t', 'nastri-mass', 'Porta i flaconi fuori macchina.'], ['Recupera', 'vis-5', 'ausiliari-vismec', 'Macina gli sfridi.']] },
  { id: 'estrusione', n: 'Estrusione', pezzo: 2, st: [['Asciuga', 'vis-1', 'ausiliari-vismec', "Toglie l'umidità dal granulo."], ['Dosa', 'vis-2', 'ausiliari-vismec', 'Pesa i componenti della ricetta.'], ['Estrude', 'bau-1', 'estrusori-bausano', 'Tubi, profili e granuli.'], ['Raffredda', 'euro-1', 'refrigerazione-eurochiller', "Fornisce l'acqua fredda alla linea."], ['Recupera', 'vis-5', 'ausiliari-vismec', 'Macina gli scarti di avvio.']] },
];

/** Tonnellate per cm² di area proiettata: valori orientativi di pratica comune, da verificare caso per caso. */
export const materiali: [string, number, number][] = [
  ['PE, PP', .3, .5], ['PS, ABS', .4, .6], ['PA (nylon), POM', .5, .8], ['PC, PMMA', .5, .8],
];
