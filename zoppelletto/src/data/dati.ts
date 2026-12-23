// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Zoppelletto', soc: 'Zoppelletto S.p.A.', tipo: 'Organization', colore: '#15181b', fondata: '1961',
  via: 'Via Camisana 278', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '+39 0444 580083', telUrl: '+390444580083', fax: '', email: 'info@zoppelletto.it', piva: '[P.IVA da confermare]', whatsapp: '',
  social: [['LinkedIn', 'https://it.linkedin.com/company/zoppelletto-spa']] as [string, string][], orari: '[Orari da confermare]', zona: 'Italia ed Europa',
  temi: ['Stampaggio a freddo', 'Cold forging', 'Tappi per radiatori', 'Raccordi termoidraulici', 'Boccole', 'Ghiere e dadi'],
  cosa: 'Stampaggio a freddo dell\'acciaio a Torri di Quartesolo, Vicenza. Dal 1961.', cta: 'Richiedi quotazione',
  invito: ['Avete il disegno?', 'Materiale, quantità annua e disegno: con questi tre dati possiamo quotare.'],
  illustrazioni: 'La pressa animata e i pezzi in acciaio sono immagini illustrative.',
  en: { cosa: 'Cold forging of steel in Torri di Quartesolo, Vicenza, Italy. Since 1961.', cta: 'Request a quote', invito: ['Do you have a drawing?', 'Material, yearly quantity and a drawing: that is all we need to quote.'], illustrazioni: 'The animated press and the steel parts are illustrations.' },
};
const luogo = encodeURIComponent(`Zoppelletto SpA, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/settori/', 'Settori'], ['/a-disegno/', 'A disegno'], ['/qualita/', 'Qualità'], ['/azienda/', 'Azienda']];
export const pagineEn: [string, string][] = [['/en/products/', 'Products'], ['/en/industries/', 'Industries'], ['/en/custom-parts/', 'Custom parts'], ['/en/quality/', 'Quality'], ['/en/company/', 'Company']];
/** Ogni pagina italiana con la sua gemella inglese. */
export const coppie: [string, string][] = [['/', '/en/'], ...pagine.map((p, i) => [p[0], pagineEn[i][0]] as [string, string]), ['/contatti/', '/en/contact/']];
