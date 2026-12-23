// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
import pietre from './pietre.json';
import colori from './colori.json';
export const ditta = {
  nome: 'Mineralgemm',
  soc: 'Mineralgemm',
  tipo: 'JewelryStore',
  colore: '#23113f',
  fondata: '1995',
  via: 'Via Lago di Tovel 48',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 572844',
  telUrl: '+390444572844',
  fax: '',
  email: 'mineralgemm@gmail.com',
  piva: '02491750242',
  whatsapp: '338 7171003',
  waUrl: '393387171003',
  social: [] as [string, string][],
  orari: 'Lunedì 15–19. Da martedì a sabato 9–12 e 15–19. Domenica chiuso.',
  zona: 'Vicenza e tutta Italia',
  temi: ['Minerali da collezione', 'Fossili', 'Gemme', 'Pietre burattate', 'Bracciali in pietra dura', 'Pendenti', 'Orecchini', 'Oggetti in pietra dura'],
  cosa: 'Minerali, fossili, gemme e gioielli in pietra dura. Negozio ad Altavilla Vicentina, spedizioni in tutta Italia.',
  cta: 'Scrivici',
  invito: ['Cerchi una pietra in particolare?', 'Dicci quale, o mandaci una foto. Se non è in negozio, proviamo a cercarla.'],
  illustrazioni: 'Le fotografie vengono dal catalogo attuale del negozio, con lo sfondo tolto. Prezzi e disponibilità sono da confermare.',
};
const luogo = encodeURIComponent(`Mineralgemm, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/catalogo/', 'Catalogo'],
  ['/minerali/', 'Minerali'],
  ['/fossili/', 'Fossili'],
  ['/pietre-burattate/', 'Pietre burattate'],
  ['/bracciali/', 'Bracciali'],
  ['/come-acquistare/', 'Come acquistare'],
  ['/negozio/', 'Il negozio'],
];

export interface Pietra { id: string; s: string; n: string; c: string; o: string; m: string; p: number; k: string[]; col: string }
export const pietreTutte: Pietra[] = (pietre as Omit<Pietra, 'col'>[]).map((x) => ({ ...x, col: (colori as Record<string, string>)[x.id] ?? 'grigio' }));
export const euro = (v: number) => v.toLocaleString('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2, useGrouping: 'always' as any });

export interface Categoria { s: string; n: string; h1: string; titolo: string; testo: string; meta: string; foto: string; sapere: [string, string][] }
export const categorie: Categoria[] = [
  { s: 'minerali', n: 'Minerali', foto: '280', h1: 'Minerali da collezione a Vicenza', titolo: 'Minerali da collezione, Vicenza | Mineralgemm, Altavilla', testo: 'Cristalli e pietre come escono dalla terra: pirite dal Perù, celestina dal Madagascar, rodocrosite dall\'Argentina.', meta: 'Minerali grezzi e cristalli da collezione con provenienza e misure: pirite, celestina, quarzo, fluorite. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Grezzo vuol dire grezzo', 'Non sono lucidati né tagliati. Spigoli e piccole scheggiature fanno parte del pezzo.'], ['Guarda la provenienza', 'Per chi colleziona, sapere da dove viene conta quanto il pezzo. Dove la conosciamo, è scritta.'], ['Come si puliscono', 'Un pennello morbido basta quasi sempre. L\'acqua rovina alcuni minerali, come la rosa del deserto.']] },
  { s: 'fossili', n: 'Fossili', foto: '532', h1: 'Fossili e ammoniti a Vicenza', titolo: 'Fossili, ammoniti e trilobiti, Vicenza | Mineralgemm', testo: 'Ammoniti, trilobiti, legno pietrificato e denti di squalo. Dal dente da 15 euro alla grande ammonite da 5.400.', meta: 'Ammoniti del Madagascar, trilobiti del Marocco, legno fossile e denti di megalodonte. Mineralgemm, negozio di fossili ad Altavilla Vicentina (Vicenza).', sapere: [['Se è restaurato, lo scriviamo', 'I denti di squalo e di megalodonte si trovano spesso rotti. Quelli sistemati sono indicati nella scheda.'], ['Cos\'è l\'iridescenza', 'Certe ammoniti conservano la madreperla della conchiglia: per questo cambiano colore quando le giri.'], ['Dove tenerli', 'Lontano dall\'umidità e dal sole diretto. Si spolverano con un pennello asciutto.']] },
  { s: 'gemme', n: 'Gemme', foto: '155', h1: 'Gemme e pietre da montare a Vicenza', titolo: 'Gemme sfuse e cabochon, Vicenza | Mineralgemm, Altavilla', testo: 'Pietre già tagliate e lucidate, da montare in un gioiello o da tenere così: tormaline, labradoriti, opali.', meta: 'Gemme sfuse e cabochon in tormalina, labradorite, lapislazzuli, opale e ametista, con misure e provenienza. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Le misure sono in millimetri', 'Se la pietra va in un anello che hai già, misura bene la sede prima di scegliere.'], ['Il colore dal vivo', 'Lo schermo cambia un po\' le tinte. Se il colore è importante, passa a vederlo in negozio, alla luce del giorno.'], ['Non tutte sono dure uguali', 'Opale e fluorite si graffiano facilmente: meglio in un pendente che in un anello di tutti i giorni.']] },
  { s: 'pietre-burattate', n: 'Pietre burattate', foto: '212', h1: 'Pietre burattate a Vicenza', titolo: 'Pietre burattate da 5 euro, Vicenza | Mineralgemm', testo: 'Piccole, lisce, da tenere in tasca. La maggior parte costa 5 euro, quindi sono anche il modo più facile per iniziare una raccolta.', meta: 'Oltre 50 pietre burattate, quasi tutte a 5 euro: apatite, ametrino, lapislazzuli, occhio di tigre. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Cosa vuol dire burattata', 'La pietra gira a lungo in un tamburo con sabbie sempre più fini, finché diventa liscia e lucida.'], ['Nessuna è uguale all\'altra', 'La foto mostra il tipo di pietra. Forma e venature cambiano da pezzo a pezzo.'], ['Per i bambini', 'Bellissime da raccogliere, ma sono piccole: vanno tenute lontano da chi mette le cose in bocca.']] },
  { s: 'bracciali', n: 'Bracciali', foto: '152', h1: 'Bracciali in pietra dura a Vicenza', titolo: 'Bracciali in pietra dura, Vicenza | Mineralgemm, Altavilla', testo: 'Più di 80 bracciali, quasi tutti sotto i 30 euro. Sfere, pietre in forma libera e qualche pezzo montato in argento.', meta: 'Bracciali in pietra dura naturale: ametista, labradorite, occhio di tigre, lapislazzuli. Da 10 euro. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['La misura', 'Molti sono montati su elastico. Se hai il polso molto sottile o molto largo, scrivicelo.'], ['Come farli durare', 'Infilali facendoli rotolare sulla mano, senza tirare. E toglili prima della doccia.'], ['Se si rompe l\'elastico', 'Tieni tutte le sfere e portale in negozio. [Servizio di reinfilatura da confermare]']] },
  { s: 'pendenti', n: 'Pendenti', foto: '583', h1: 'Pendenti in pietra dura a Vicenza', titolo: 'Pendenti in pietra dura e argento, Vicenza | Mineralgemm', testo: 'Labradorite, larimar, opale, ametista. Molti sono montati in argento.', meta: 'Pendenti in pietra naturale, molti montati in argento: labradorite, larimar, opale nobile, ametista. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Con o senza catena', 'Non tutti hanno la catena. Chiedici se è compresa prima di ordinare.'], ['L\'argento scurisce', 'È normale. Torna lucido con un panno per argento, senza bagnare la pietra.'], ['Pietre delicate', 'Larimar, opale e malachite temono profumi e detersivi.']] },
  { s: 'orecchini', n: 'Orecchini', foto: '164', h1: 'Orecchini in pietra naturale a Vicenza', titolo: 'Orecchini in pietra naturale, Vicenza | Mineralgemm', testo: 'Rubino, zaffiro, tanzanite, ambra del Baltico. Quasi tutti sotto i 100 euro.', meta: 'Orecchini in pietra naturale: rubino, zaffiro, tanzanite, granato, ambra. Molti in argento. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['La montatura', 'Quando sappiamo che è argento, è scritto nella scheda. Se sei allergico ai metalli, chiedici conferma.'], ['Il peso', 'Le sfere grandi si sentono. Per tutti i giorni conviene scegliere pietre piccole.'], ['Un regalo', 'Scrivici per chi è e quanto vuoi spendere: ti aiutiamo a scegliere.']] },
  { s: 'collane', n: 'Collane', foto: '142', h1: 'Collane in pietra dura a Vicenza', titolo: 'Collane in pietra dura e perle, Vicenza | Mineralgemm', testo: 'Malachite, ossidiana rossa, onice e perle di fiume. Poche, e ognuna è un pezzo solo.', meta: 'Collane in malachite, onice, ossidiana, madreperla e perle di fiume. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Quanto è lunga', '45 centimetri arrivano alla base del collo. Con 60 si passa dalla testa senza aprirla.'], ['Il nodo tra le pietre', 'Alcune hanno un nodo tra una pietra e l\'altra: se il filo si rompe, le pietre non si perdono.'], ['Le perle', 'Si mettono per ultime, dopo profumo e lacca, e si puliscono con un panno morbido.']] },
  { s: 'anelli', n: 'Anelli', foto: '317', h1: 'Anelli con pietre naturali a Vicenza', titolo: 'Anelli con ametista e topazio, Vicenza | Mineralgemm', testo: 'Ametista, topazio azzurro e pietra di luna. Sono pezzi singoli, ognuno nella sua misura.', meta: 'Anelli con ametista, topazio azzurro e pietra di luna. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['La misura del dito', 'Nella scheda trovi il numero. Se non conosci il tuo, portaci un anello che ti sta bene.'], ['Se la misura non va', 'Spesso un anello in argento si può adattare. [Servizio da confermare]'], ['Ogni giorno?', 'L\'ametista regge bene. La pietra di luna è più delicata: toglila per i lavori di casa.']] },
  { s: 'pendolini', n: 'Pendolini', foto: '379', h1: 'Pendolini in pietra dura a Vicenza', titolo: 'Pendolini in pietra dura, Vicenza | Mineralgemm', testo: 'Venti pietre diverse, stessa forma e stesso prezzo: 20 euro, con la catenella.', meta: 'Pendolini in pietra naturale con catena: ametista, malachite, crisocolla, cristallo di rocca. 20 euro. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['Come sono fatti', 'Una punta sfaccettata di circa 35 millimetri, con catenella e anellino in metallo.'], ['Quale scegliere', 'Scegli il colore che ti piace. La forma e il peso sono molto simili.'], ['Come tenerlo', 'In un sacchetto morbido: la punta è la parte che si scheggia più facilmente.']] },
  { s: 'oggetti', n: 'Oggetti e sfere', foto: '411', h1: 'Sfere e oggetti in pietra dura a Vicenza', titolo: 'Sfere, piramidi e oggetti in pietra dura | Mineralgemm, Vicenza', testo: 'Sfere, piramidi, animali scolpiti. E qualche pezzo che non ti aspetti, come un orecchio in agata.', meta: 'Sfere, piramidi, sculture e vetrine in pietra dura: shungite, ametista, celestina, lapislazzuli. Mineralgemm, Altavilla Vicentina (Vicenza).', sapere: [['La base per le sfere', 'Una sfera rotola: serve un anello d\'appoggio. [Supporti disponibili da confermare]'], ['I pezzi pesanti', 'Per quadri, mobili e sculture grandi la consegna si decide insieme, oppure si ritirano in negozio.'], ['Al sole', 'Ametista e fluorite possono scolorire se restano mesi sul davanzale.']] },
];
export const nomeCat = (s: string) => categorie.find((c) => c.s === s)?.n ?? '';

// Dove cadono i segnalini sulla carta: longitudine e latitudine indicative del paese.
export const posti: Record<string, [number, number]> = { Madagascar: [46.7, -19.4], Brasile: [-47, -14], 'Perù': [-75, -10.5], Messico: [-102, 23.5], India: [78.5, 21], Sudafrica: [24.5, -29.5], Pakistan: [69, 30], Russia: [33.5, 62.8], Cina: [105, 33], Marocco: [-6.5, 31.8], Argentina: [-65.5, -33], Malawi: [34.2, -13.2], Botswana: [23.8, -22], Mali: [-3, 17.3], Italia: [11.5, 43.8], Canada: [-118, 56], 'Stati Uniti': [-117.5, 34.5], Australia: [134, -25], Colombia: [-73.5, 4.5], Spagna: [-3.8, 40.3], Tanzania: [35.3, -5.6], Etiopia: [39.5, 9.3], Bolivia: [-64.5, -17], 'Mar Baltico': [19.8, 55.8] };

// La stessa pietra in forme diverse, sempre con pezzi del catalogo.
export const forme: [string, string, string[]][] = [
  ['Ametista', 'Viola, dal lilla al quasi nero.', ['155', '411', '378', '583', '152', '317']],
  ['Fluorite', 'Verde e viola, spesso nello stesso pezzo.', ['529', '485', '416', '400', '429', '501']],
  ['Lapislazzuli', 'Blu con puntini dorati di pirite.', ['515', '479', '131', '418', '233', '314']],
  ['Ambra', 'Non è una pietra: è resina di alberi antichissimi.', ['149', '446', '125', '164', '447']],
  ['Labradorite', 'Grigia finché non la giri. Poi si accende di blu.', ['160', '509', '585', '582', '161', '396']],
];
