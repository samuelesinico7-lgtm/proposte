// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Dioma', soc: 'Dioma S.r.l.', tipo: 'Organization', colore: '#a2bdd0', fondata: '1967',
  via: 'Via dell\'Economia 24/26', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '0444 965475', telUrl: '+390444965475', fax: '', email: 'info@dioma.it', piva: '03125920243', whatsapp: '',
  social: [] as [string, string][], orari: '[DA CONFERMARE]', zona: 'Europa',
  temi: ['Stampi per materie plastiche', 'Stampaggio a iniezione', 'Tecnopolimeri', 'Componenti automotive in plastica', 'Co-stampaggio', 'Manutenzione stampi'],
  cosa: 'Stampi e stampaggio di materie plastiche a Vicenza, dal 1967.',
  cta: 'Invia il tuo progetto',
  invito: ['Avete un pezzo da fare in plastica?', 'Mandateci il disegno o il file 3D. Vi diciamo se si può fare, come conviene farlo e che stampo serve.'],
  illustrazioni: 'La prima animazione è un\'illustrazione al computer. Le fotografie di stampi, pezzi e persone vengono dal sito attuale di Dioma.',
};
const luogo = encodeURIComponent('Dioma Srl, Via dell\'Economia 24, 36100 Vicenza VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent('Via dell\'Economia 24, 36100 Vicenza VI')}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/stampi/', 'Stampi'], ['/stampaggio/', 'Stampaggio'], ['/settori/', 'Settori'], ['/qualita/', 'Qualità'], ['/azienda/', 'Chi siamo'], ['/lavora-con-noi/', 'Lavora con noi']];
export const settori = [
  { s: 'automotive', n: 'Automotive', f: 'tachimetri', alt: 'Cornice doppia per tachimetri in plastica nera', cosa: 'Cruscotti, tachimetri, fari, porta bevande, maschere autoradio', testo: 'È il settore in cui lavoriamo di più. Il pezzo si vede e si tocca ogni giorno: deve essere bello, preciso e uguale in tutta la serie. Collaboriamo, in modo diretto e indiretto, con case automobilistiche come FIAT, Audi e Maserati.' },
  { s: 'illuminazione', n: 'Illuminazione', f: 'fanale', alt: 'Fanale posteriore rosso', cosa: 'Fari, catarifrangenti, guide luce', testo: 'Pezzi trasparenti e colorati che devono portare la luce dove serve. Qui ogni segno dello stampo si vede: la superficie della cavità decide il risultato.' },
  { s: 'condizionamento', n: 'Condizionamento', f: 'ventola', alt: 'Gruppo di ventilazione con girante bianca', cosa: 'Gruppi di ventilazione, griglie, profili', testo: 'Corpi, giranti e griglie per impianti di ventilazione e climatizzazione. Contano l\'equilibrio della girante e gli accoppiamenti tra le parti.' },
  { s: 'elettrodomestico', n: 'Elettrodomestico', f: 'caffe', alt: 'Componenti in plastica per macchine da caffè', cosa: 'Macchine da caffè ed elettrodomestici vari', testo: 'Parti estetiche e parti interne per macchine da caffè e piccoli elettrodomestici.' },
  { s: 'elettrico', n: 'Elettrico', f: 'placche', alt: 'Placche e frutti per interruttori', cosa: 'Placche, contatti auto, componenti elettrici, gruppi batterie', testo: 'Placche, frutti, contatti e contenitori per batterie: pezzi piccoli, con incastri precisi e spesso con inserti metallici.' },
  { s: 'industriale', n: 'Industriale', f: 'pompa', alt: 'Corpi pompa in plastica', cosa: 'Pompe acqua, componenti diesel, ventoline', testo: 'Applicazioni e componenti per pompe ad uso industriale, per marchi italiani ed esteri.' },
];
