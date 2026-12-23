// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: '3D Es.Se.', soc: '3D Es.Se. S.r.l.s.', tipo: 'ProfessionalService', colore: '#1b1f2a', fondata: '',
  via: 'Via Roma 61', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 580437', telUrl: '+390444580437', fax: '', email: '[E-mail da confermare]', piva: '[P.IVA da confermare]', whatsapp: '',
  social: [] as [string, string][], orari: '[Orari da confermare]', zona: 'Vicenza e Veneto',
  temi: ['Progettazione CAD', 'Prototipazione rapida', 'Reverse engineering', 'Manualistica tecnica', 'Ricerca brevetti', 'Corsi CAD'],
  cosa: 'Progettazione CAD, prototipi, reverse engineering e manuali tecnici a Torri di Quartesolo, Vicenza.',
  cta: 'Invia il progetto',
  invito: ['Avete un file, un disegno o solo il pezzo?', 'Si parte da qualunque dei tre. Raccontateci a cosa deve servire.'],
  illustrazioni: 'I pezzi in 3D sono esempi illustrativi, non progetti di clienti.',
};
const luogo = encodeURIComponent(`3D Es.Se., ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/progettazione/', 'Progettazione'], ['/prototipi/', 'Prototipi'], ['/brevetti/', 'Brevetti'], ['/manuali/', 'Manuali'], ['/corsi-cad/', 'Corsi CAD'], ['/settori/', 'Settori'], ['/azienda/', 'Azienda']];
