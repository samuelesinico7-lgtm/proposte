// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Stefani Argento', soc: 'Stefani Argento S.r.l.', tipo: 'Organization', colore: '#26507f', fondata: '1982',
  via: 'Via dell\'Oreficeria 40', cap: '36100', citta: 'Vicenza', prov: 'VI',
  tel: '+39 0444 288136', telUrl: '+390444288136', fax: '', email: 'info@stefaniargento.com', piva: '01338730243', whatsapp: '',
  social: [] as [string, string][], orari: '7.30 – 19.30, giorni [da confermare]', zona: 'Italia ed estero',
  temi: ['Gioielli in argento 925', 'Catene in argento', 'Argenteria all\'ingrosso', 'Sterling silver jewelry', 'Charms', 'Portafoto in argento'],
  cosa: 'Gioielli in argento 925 per rivenditori e grossisti. Prodotti a Vicenza dal 1982.', cta: 'Richiedi il catalogo B2B',
  invito: ['Parliamo con chi rivende', 'Diteci chi siete e che linee trattate: vi mandiamo il catalogo e una quotazione.'],
  illustrazioni: 'Le immagini dei gioielli sono illustrazioni al computer: le fotografie vere vanno scattate in azienda.',
  en: { orari: '7.30 am – 7.30 pm, days [to be confirmed]', cosa: '925 sterling silver jewellery for retailers and wholesalers. Made in Vicenza, Italy, since 1982.', cta: 'Request the B2B catalogue', invito: ['We work with the trade', 'Tell us who you are and which lines you carry: we will send you the catalogue and a quotation.'], illustrazioni: 'The jewellery pictures are computer illustrations: real photographs are still to be taken at the factory.' },
};
/** Accesso dei clienti già registrati, sul catalogo che l'azienda usa oggi. */
export const accesso = 'https://www.stefaniargento.com/login.aspx', registrazione = 'https://www.stefaniargento.com/en/register.aspx';
const luogo = encodeURIComponent(`Stefani Argento, ${ditta.via}, ${ditta.cap} ${ditta.citta}`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta}`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/collezioni/', 'Collezioni'], ['/catalogo/', 'Catalogo B2B'], ['/rivenditori/', 'Per i rivenditori'], ['/azienda/', 'Chi siamo'], ['/fiere/', 'Fiere']];
export const pagineEn: [string, string][] = [['/en/collections/', 'Collections'], ['/en/catalogue/', 'B2B catalogue'], ['/en/trade/', 'For the trade'], ['/en/company/', 'About us'], ['/en/shows/', 'Shows']];
import { famiglie } from './famiglie';
/** Ogni pagina italiana con la sua gemella inglese. */
export const coppie: [string, string][] = [['/', '/en/'], ...pagine.map((p, i) => [p[0], pagineEn[i][0]] as [string, string]), ['/contatti/', '/en/contact/'], ...famiglie.map((f) => [`/collezioni/${f.it.s}/`, `/en/collections/${f.en.s}/`] as [string, string])];
