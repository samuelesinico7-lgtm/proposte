// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Gasparoni', soc: 'Gasparoni Creazioni in Ferro S.r.l.', tipo: 'HomeAndConstructionBusiness', colore: '#140c07', fondata: '1922',
  via: 'Via Camisana 94', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 580170', telUrl: '+390444580170', fax: '', email: 'info@gasparonisrl.it', piva: '03584590248', whatsapp: '',
  social: [['Instagram', 'https://www.instagram.com/gasparonicreazioniinferro/']] as [string, string][], orari: '[Orari da confermare]', zona: 'Province di Vicenza e Padova',
  temi: ['Cancelli in ferro', 'Recinzioni', 'Inferriate', 'Scale in ferro', 'Parapetti', 'Soppalchi', 'Verande e pompeiane', 'Ferro battuto', 'Gruppi di riduzione gas'],
  cosa: 'Creazioni in ferro battuto e zincato a Torri di Quartesolo, Vicenza. Dal 1922.',
  cta: 'Richiedi preventivo',
  invito: ['Fotografate il posto', 'Con una foto e la larghezza possiamo già dirvi cosa si può fare. Poi veniamo a misurare.'],
  illustrazioni: 'La villa della prima pagina, il cancello da disegnare e il ferro caldo sono immagini al computer. Le fotografie vengono dal sito attuale di Gasparoni.',
};
const luogo = encodeURIComponent('Gasparoni Creazioni in Ferro, Via Camisana 94, 36040 Torri di Quartesolo VI');
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent('Via Camisana 94, 36040 Torri di Quartesolo VI')}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/cancelli/', 'Cancelli'], ['/inferriate/', 'Inferriate'], ['/scale/', 'Scale'], ['/gazebo/', 'Verande'], ['/realizzazioni/', 'Realizzazioni'], ['/come-lavoriamo/', 'Come lavoriamo'], ['/azienda/', 'Azienda']];
