/** Per ogni tipo di impianto: titolo, che cosa serve, codici dei prodotti. */
export const impianti: [string, string, string, string[]][] = [
  ['pompe', 'Pompe di calore e sistemi ibridi', 'Portate alte e salti di temperatura bassi: contano l\'accumulo, la pulizia dell\'acqua e le perdite di carico. In più la N-ICEMUT protegge l\'impianto dal gelo se manca la corrente.', ['569', '483', '474', '443', '479', '516']],
  ['zone', 'Case divise in zone', 'Ogni ambiente ha il suo termostato e la sua valvola. Il Mutbox raccoglie tutto in una cassetta da incasso.', ['8', '140', '10', '568', '584']],
  ['centralizzati', 'Impianti centralizzati e HVAC', 'Valvole a rotore e a otturatore, motorizzabili, per caldaie, sottostazioni e unità di trattamento aria.', ['38', '21', '27', '395', '417']],
  ['sanitaria', 'Acqua calda sanitaria', 'La termostatica miscela calda e fredda e tiene la temperatura scelta, senza alimentazione elettrica.', ['422', '501', '29', '105', '50']],
  ['biomassa', 'Pellet, legna e cippato', 'La caldaia vuole un ritorno caldo, altrimenti i fumi condensano. La valvola anticondensa se ne occupa da sola.', ['41', '43', '40', '49', '48']],
  ['solare', 'Solare termico', 'Versioni adatte all\'acqua molto calda che arriva dai pannelli.', ['20', '420', '18', '16', '532']],
];
