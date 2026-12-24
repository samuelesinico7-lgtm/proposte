export const prodotti = [
  { s: 'stampi', n: 'Stampi', d: 'Danno forma alla lamina: un punzone scende, la matrice la accoglie.', quale: 'stampo' as const },
  { s: 'trance', n: 'Trance', d: 'Tagliano il nastro. Un colpo, un pezzo, sempre uguale.', quale: 'trancia' as const },
  { s: 'minuteria', n: 'Minuteria', d: 'I piccoli componenti che escono dalle nostre trance.', quale: 'minuteria' as const },
];
export const passi = [
  ['Il disegno', 'DXF o PDF con le quote. Se non c\'è, basta un pezzo campione o uno schizzo a mano.'],
  ['Il metallo', 'Quale lega e quale spessore. Da qui dipende il gioco tra punzone e matrice.'],
  ['La quantità', 'Quanti pezzi al mese. Per pochi pezzi basta uno stampo semplice, per molti ne serve uno a più passi.'],
  ['La pressa', 'Che macchina avete e quanto spazio c\'è: lo stampo deve entrarci.'],
];
