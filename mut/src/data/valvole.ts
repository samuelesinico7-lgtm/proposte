/** Portata Kvs (m³/h con 1 bar di perdita di carico) letta dalle schede tecniche MUT.
    codice prodotto, modello, attacco, vie, impiego, Kvs, pressione nominale, temperatura */
export type Valvola = [string, string, string, number, string, number, string, string];
export const valvole: Valvola[] = [
  ['7', 'SF 2 vie', '1/2"', 2, 'zona', 6, 'PN10', ''], ['7', 'SF 2 vie', '3/4"', 2, 'zona', 8, 'PN10', ''], ['7', 'SF 2 vie', '1"', 2, 'zona', 10, 'PN10', ''],
  ['140', 'TMO 2 vie', '', 2, 'zona', 10, '', ''], ['432', 'TMO 2 vie XL', '1" e 1"1/4', 2, 'zona', 38, 'PN16', '2-90 °C'],
  ['8', 'VMR 3 vie 15', '', 3, 'zona', 3.5, 'PN10', '2-110 °C'], ['90', 'TMO 3 vie', '', 3, 'zona', 5, 'PN10', '5-90 °C'],
  ['13', 'SF 15, 3 vie', '', 3, 'zona', 6.6, 'PN10', '5-110 °C'], ['8', 'VMR 3 vie 20 e 22', '', 3, 'zona', 7, 'PN10', '2-110 °C'], ['13', 'SF 20, 3 vie', '', 3, 'zona', 8, 'PN10', '5-110 °C'], ['8', 'VMR 3 vie 25 e 28', '', 3, 'zona', 8, 'PN10', '2-110 °C'],
  ['8', 'VMR 3 vie 32', '', 3, 'zona', 12, 'PN10', '2-110 °C'], ['13', 'SF 25, 3 vie', '', 3, 'zona', 12.6, 'PN10', '5-110 °C'], ['477', 'VS3P-L DN25', '1"', 3, 'zona', 15.5, 'PN16', ''], ['435', 'TMO 3 vie XL', '1" e 1"1/4', 3, 'zona', 15.5, 'PN16', ''], ['477', 'VS3P-L DN32', '1"1/4', 3, 'zona', 21.2, 'PN16', ''],
  ['422', 'RA 20E', '', 3, 'sanitaria', 0.9, '', ''], ['501', 'TWR RAX', '', 3, 'sanitaria', 2.4, 'PN10', 'fino a 110 °C'], ['105', 'RAJ', '1"1/4', 3, 'sanitaria', 9.1, '14 bar', 'fino a 110 °C'], ['105', 'RAJ', '1"1/2', 3, 'sanitaria', 14.5, '14 bar', 'fino a 110 °C'], ['105', 'RAJ', '2"', 3, 'sanitaria', 19, '14 bar', 'fino a 110 °C'],
  ['41', 'TM 3000', '3/4"', 3, 'biomassa', 8, 'PN10', '5-110 °C'], ['41', 'TM 3000', '1"', 3, 'biomassa', 9, 'PN10', '5-110 °C'], ['41', 'TM 3000', '1"1/4', 3, 'biomassa', 10, 'PN10', '5-110 °C'], ['43', 'TM 2000', '3/4"', 3, 'biomassa', 10, '', ''], ['43', 'TM 2000', '1"', 3, 'biomassa', 14, '', ''], ['43', 'TM 2000', '1"1/4', 3, 'biomassa', 15, '', ''], ['43', 'TM 2000', '1"1/2', 3, 'biomassa', 16, '', ''],
  ['38', 'VDM 3000E', '1"', 3, 'miscelazione', 9, 'PN10', '5-110 °C'], ['39', 'VDM 3000', '3/4"', 3, 'miscelazione', 6.3, 'PN10', '5-110 °C'],
];
