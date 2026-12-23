// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Zin Fiorenzo',
  soc: 'Zin Fiorenzo S.n.c.',
  tipo: 'HomeAndConstructionBusiness',
  colore: '#cd1910',
  fondata: '',
  via: 'Via Firenze 67/69',
  cap: '36077',
  citta: 'Altavilla Vicentina',
  prov: 'VI',
  tel: '0444 572182',
  telUrl: '+390444572182',
  fax: '0444 335434',
  email: 'info@zinfiorenzo.it',
  piva: '[P.IVA da confermare]',
  whatsapp: '',
  social: [] as [string, string][],
  orari: '[Orari da confermare]',
  zona: 'Vicenza e provincia',
  temi: ['Falegnameria', 'Mobili su misura', 'Arredamento bar e birrerie', 'Allestimenti fieristici', 'Serramenti in legno', 'Scale in legno'],
  cosa: 'Falegnameria ad Altavilla Vicentina: serramenti, arredamenti su misura e allestimenti fieristici.',
  cta: 'Richiedi preventivo',
  invito: ['Avete già le misure?', 'Bastano larghezza, altezza e una foto della parete. Il resto lo vediamo insieme.'],
  illustrazioni: 'Il bar, lo stand, la scala e il mobile che si adatta sono immagini disegnate al computer, non lavori realizzati da Zin Fiorenzo.',
};
const luogo = encodeURIComponent(`Zin Fiorenzo, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [
  ['/arredi-su-misura/', 'Su misura'],
  ['/bar-e-locali/', 'Bar e locali'],
  ['/allestimenti-fieristici/', 'Fiere'],
  ['/serramenti-e-scale/', 'Serramenti e scale'],
  ['/lavori/', 'Lavori'],
  ['/azienda/', 'Azienda'],
];
