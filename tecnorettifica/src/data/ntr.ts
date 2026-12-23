// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'officina prima di pubblicare.
export const ditta = {
  nome: 'Nuova Tecnorettifica',
  soc: 'Nuova Tecnorettifica S.r.l.',
  via: 'Via dei Laghi 28',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 371479',
  telUrl: '+390444371479',
  fax: '0444 371568',
  email: 'nuovatecnorettifica@gmail.com',
  piva: '03995760240',
  facebook: 'https://www.facebook.com/Nuova-Tecnorettifica-SRL-1720630631530045/',
  orari: '[Orari di apertura da confermare]',
};
export const mappa = 'https://www.google.com/maps/search/?api=1&query=Nuova%20Tecnorettifica%2C%20Via%20dei%20Laghi%2028%2C%2036077%20Altavilla%20Vicentina%20VI';
export const mappaIncorporata = 'https://www.google.com/maps?q=Via%20dei%20Laghi%2028%2C%2036077%20Altavilla%20Vicentina%20VI&output=embed&hl=it';

export const pagine: [string, string][] = [
  ['/rettifica-motori/', 'Rettifica motori'],
  ['/alberi-di-trasmissione/', 'Alberi di trasmissione'],
  ['/settori/', 'Settori'],
  ['/ricambi-in-offerta/', 'Ricambi'],
  ['/galleria/', 'Galleria'],
  ['/chi-siamo/', 'Chi siamo'],
];

/** I gruppi del motore: gli stessi nella home, nella pagina Rettifica e nel modulo. */
export const gruppi = [
  {
    id: 'testata', nome: 'Testata', foto: 'testata-dettaglio', alt: 'Piano di una testata con le sedi delle valvole, vista di taglio',
    breve: 'Chiude i cilindri e porta le valvole. Se il motore ha scaldato troppo può deformarsi: la guarnizione non tiene più e l\'acqua passa dove non deve.',
    segnali: ['Il motore consuma acqua', 'Fumo bianco anche a motore caldo', 'Olio chiaro e schiumoso'],
    testo: 'Il piano della testata deve essere diritto, perché la guarnizione sigilla solo contro una superficie piana. Anche le sedi delle valvole contano: se non chiudono bene, il cilindro perde compressione.',
  },
  {
    id: 'cilindri', nome: 'Cilindri e pistoni', foto: 'pistone', alt: 'Un pistone nel suo cilindro, visto dall\'alto del blocco motore',
    breve: 'Con le ore di lavoro il cilindro si ovalizza e le fasce non tengono. Rettificare vuol dire riportarlo rotondo, a una misura appena più grande, e montare pistoni di quella misura.',
    segnali: ['Fumo azzurro allo scarico', 'Consumo d\'olio che cresce', 'Poca compressione, avviamento difficile'],
    testo: 'Il cilindro si consuma di più in alto, dove le fasce invertono il moto. La rettifica toglie il materiale che serve a riavere un foro cilindrico, poi si sceglie il pistone maggiorato che ci va con il gioco giusto.',
  },
  {
    id: 'albero', nome: 'Albero motore e bielle', foto: 'albero-motore', alt: 'Albero motore con i perni lucidi, accanto a un albero a camme',
    breve: 'Un perno rigato fa calare la pressione dell\'olio e battere le bronzine. Si rettifica a una misura più piccola e si montano bronzine adatte.',
    segnali: ['Colpi metallici dal basamento', 'Pressione dell\'olio bassa a caldo', 'Limatura nel filtro dell\'olio'],
    testo: 'I perni di banco e di biella lavorano su un velo d\'olio sottilissimo. Se la superficie è rigata o il perno è ovale, quel velo si rompe. La rettifica rifà il perno a una misura minorata, e le bronzine si scelgono di conseguenza.',
  },
];

export const settori = [
  { id: 'auto', nome: 'Auto', forma: 'Auto', q: 'un\'auto', testo: 'Motori a benzina e diesel. Se l\'auto vale ancora, rifare il motore che ha già può costare meno che cercarne un altro.', porta: 'Libretto, codice motore e una descrizione di cosa è successo.' },
  { id: 'veicoli-industriali', nome: 'Veicoli industriali', forma: 'Camion', q: 'un veicolo industriale', testo: 'Camion e mezzi da lavoro che fanno molti chilometri sotto carico. Oltre al motore, qui si consuma l\'albero di trasmissione: ripariamo tutti e due.', porta: 'Marca e modello, chilometri e, per la trasmissione, le misure dell\'albero.' },
  { id: 'mezzi-agricoli', nome: 'Mezzi agricoli', forma: 'Trattore', q: 'un mezzo agricolo', testo: 'Trattori e macchine per il campo, anche con motori piccoli, come i bicilindrici. Il lavoro si programma meglio nei mesi in cui il mezzo è fermo.', porta: 'Marca, modello, ore di lavoro e codice motore dalla targhetta.' },
  { id: 'movimento-terra', nome: 'Macchine movimento terra', forma: 'Escavatore', q: 'una macchina movimento terra', testo: 'Escavatori e pale lavorano nella polvere e a pieno carico: filtri e olio trascurati si pagano su cilindri e bronzine.', porta: 'Modello della macchina, ore di lavoro, codice motore.' },
  { id: 'natanti', nome: 'Natanti', forma: 'Barca', q: 'un natante', testo: 'Motori marini. Conviene smontarli a fine stagione, così la barca torna in acqua pronta a primavera.', porta: 'Marca del motore, ore di navigazione e se lavora in acqua dolce o salata.' },
  { id: 'locomotori', nome: 'Locomotori', forma: 'Locomotore', q: 'un locomotore', testo: 'Motori diesel di grande dimensione, dove ogni componente va misurato e lavorato singolarmente.', porta: 'Tipo di motore, disegni o misure dei pezzi da lavorare.' },
];

export const ricambi = [
  { id: 'testata-bmw', nome: 'Testata BMW 320d revisionata', foto: 'testata-bmw', alt: 'Testata BMW 320d revisionata, vista dal lato delle valvole', testo: 'Testata già revisionata. [Prezzo e disponibilità da confermare]' },
  { id: 'motore-ruggerini', nome: 'Motore Ruggerini bicilindrico', foto: 'motore-ruggerini', alt: 'Motore Ruggerini a due cilindri appoggiato su un telo verde', testo: 'Motore a due cilindri. [Stato, prezzo e disponibilità da confermare]' },
];
