// Tutti i dati dell'azienda. I testi tra parentesi quadre sono da confermare con l'azienda prima di pubblicare.
export const ditta = {
  nome: 'Covolo Battista', soc: 'Covolo Battista S.n.c.', tipo: 'HomeAndConstructionBusiness', colore: '#0d2b20', fondata: '',
  via: 'Via Fornaci 18', cap: '36040', citta: 'Torri di Quartesolo', prov: 'VI',
  tel: '0444 580006', telUrl: '+390444580006', fax: '', email: 'info@covolo.it', piva: '[P.IVA da confermare]', whatsapp: '347 764 2403',
  social: [] as [string, string][], orari: '[Da confermare: lun-ven 8-12 e 14-18.30]', zona: 'Vicenza e provincia',
  temi: ['Reti metalliche', 'Recinzioni', 'Cancelli metallici', 'Gabbioni', 'Posa di recinzioni'],
  cosa: 'V Recinzioni: reti metalliche, pannelli, cancelli e posa in opera a Torri di Quartesolo, Vicenza.',
  cta: 'Richiedi preventivo',
  invito: ['Quanti metri dovete chiudere?', 'Metri, altezza e una foto del posto: con questi tre dati iniziamo il preventivo.'],
  illustrazioni: 'La casa della prima pagina, il gabbione e i disegni delle reti sono immagini al computer, non lavori realizzati da Covolo.',
};
const luogo = encodeURIComponent(`Covolo Battista, ${ditta.via}, ${ditta.cap} ${ditta.citta} VI`);
export const mappa = `https://www.google.com/maps/search/?api=1&query=${luogo}`;
export const mappaIncorporata = `https://www.google.com/maps?q=${encodeURIComponent(`${ditta.via}, ${ditta.cap} ${ditta.citta} VI`)}&output=embed&hl=it`;
export const pagine: [string, string][] = [['/prodotti/', 'Prodotti'], ['/posa-in-opera/', 'Su misura e posa'], ['/settori/', 'Settori'], ['/catalogo/', 'Catalogo'], ['/azienda/', 'Azienda']];
