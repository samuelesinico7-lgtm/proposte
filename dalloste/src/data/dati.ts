// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: "Dall'Oste Serramenti",
  soc: "Dall'Oste S.a.s. di Dall'Oste Michele & C.",
  tipo: 'GeneralContractor',
  colore: '#e9b45c',
  fondata: '1980',
  via: 'Via Lago di Garda 32',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 573499',
  telUrl: '+390444573499',
  fax: '0444 574885',
  email: '[E-mail da confermare]',
  piva: '01228290241',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Provincia di Vicenza',
  temi: ['Serramenti in legno', 'Serramenti in legno-alluminio', 'Scuri in legno', 'Porte interne', 'Porte blindate', 'Porte tagliafuoco'],
  cosa: 'Serramenti, scuri e porte in legno ad Altavilla Vicentina, Vicenza.',
  cta: 'Richiedi preventivo',
  invito: ['Quante finestre dovete cambiare?', 'Mandateci misure, anche a occhio, e due foto. Vi diciamo cosa conviene e quanto costa.'],
  illustrazioni: "Le immagini di finestre, scuri, porte e stanze sono ricostruzioni 3D, non fotografie di lavori dell'azienda.",
};
const luogo = encodeURIComponent(`Dall'Oste Serramenti, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;

export const pagine: [string, string][] = [
  ['/serramenti/', 'Finestre'],
  ['/scuri-balconi/', 'Scuri e balconi'],
  ['/porte-interne/', 'Porte interne'],
  ['/sicurezza/', 'Sicurezza'],
  ['/componi/', 'Componi'],
  ['/galleria/', 'Galleria'],
  ['/chi-siamo/', 'Chi siamo'],
];

export const colori = [
  { id: 'naturale', nome: 'Legno naturale', img: 'naturale' },
  { id: 'noce', nome: 'Tinta noce', img: 'noce' },
  { id: 'verde', nome: 'Verde persiana', img: 'verde' },
  { id: 'bianco', nome: 'Laccato bianco', img: 'bianco' },
];
