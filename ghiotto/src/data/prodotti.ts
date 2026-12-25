// Prodotti e dati tecnici ripresi dal catalogo F.lli Ghiotto 2021. d = [voce, valore].
export interface Prodotto { id: string; n: string; t: string; d: [string, string][]; r?: string; foto?: string }
export interface Famiglia { id: string; n: string; h: string; tit: string; desc: string; l: string; img: string; alt: string; gruppi: { n: string; t?: string; p: Prodotto[] }[] }
const ug = 'Ugelli', se = 'Serbatoio', ar = 'Aria', pr = 'Pressione', sb = '250-300 l/min', ri = 'Ugello, ago e testina', gz = 'Testina, manometro, tubo', gm = 'Manometro';
export const famiglie: Famiglia[] = [
  { id: 'raccordi', n: 'Raccordi e rubinetti', h: 'Raccordi e rubinetti per aria compressa', tit: 'Raccordi per aria compressa a Montecchio Maggiore, Vicenza', desc: 'Rubinetti rapidi, innesti, raccordi e valvole per aria compressa fino a 25 bar. F.lli Ghiotto, prodotti in Italia a Montecchio Maggiore, Vicenza.', l: 'Rubinetti universali per innesti Italia, Germania, Svizzera e USA, nipples, riduzioni, valvole.', img: 'high-quality', alt: 'Rubinetto rapido High Quality in ottone',
    gruppi: [
      { n: 'Rubinetti rapidi', t: 'Un solo rubinetto accetta gli innesti I, D, S e USA.', p: [
        { id: 'air-safety', n: 'Air Safety', t: 'Scarica la pressione prima di sganciarsi. Niente colpi a chi lavora.', d: [[pr, 'fino a 25 bar'], ['Temperatura', '-15 / +80 °C'], ['Materiali', 'ottone, acciaio inox, nylon'], ['Innesti', 'I, D, S, USA']] },
        { id: 'high-quality', n: 'High Quality', t: 'Ghiera color ottone, per l\'uso di tutti i giorni in officina.', d: [[pr, 'fino a 16 bar'], ['Portata a 6 bar', '2000 l/min'], ['Temperatura', '-15 / +80 °C'], ['Innesti', 'I, D, S, USA']] },
        { id: 'prestige', n: 'Prestige', t: 'Stesse prestazioni della High Quality, finitura argento.', d: [[pr, 'fino a 16 bar'], ['Portata a 6 bar', '2000 l/min'], ['Temperatura', '-15 / +80 °C'], ['Innesti', 'I, D, S, USA']] },
        { id: 'e-line', n: 'E-Line', t: 'La linea essenziale, anche con portagomma e molla.', d: [[pr, 'fino a 16 bar'], ['Portata a 6 bar', '2000 l/min'], ['Attacchi', '1/8, 1/4, 3/8, 1/2'], ['Innesti', 'I, D, S, USA']] },
        { id: 'instant-air', n: 'Instant Air', t: 'Un getto d\'aria sempre a portata di mano, senza cambiare pistola.', d: [[pr, 'fino a 12 bar'], ['Portata a 6 bar', '1800 l/min'], ['Temperatura', '-15 / +80 °C'], ['Innesti', 'I, D, S, USA']] }] },
      { n: 'Raccordi e valvole', p: [
        { id: 'serie-c', n: 'Raccordi serie C', t: 'Raccordi a calzamento, diritti e a gomito.', d: [['Tubo', 'da 4x6 a 10x12 mm'], ['Filetti', '1/8, 1/4, 3/8, 1/2']] },
        { id: 'valvola', n: 'Valvole', t: 'Valvole di ritegno, di sicurezza e rubinetti di linea.', d: [['Tipi', 'ritegno, sicurezza, linea'], ['Taratura', 'pressione da indicare nell\'ordine']] }] }] },
  { id: 'gruppi-frl', n: 'Gruppi FRL', h: 'Gruppi filtro, regolatore, lubrificatore', tit: 'Gruppi filtro regolatori lubrificatori | Veneto', desc: 'Gruppi FRL Airtech e Airjet da 1/8 a 1 pollice, fino a 18 bar in ingresso e 4600 Nl/min. Prodotti in Italia da F.lli Ghiotto, Montecchio Maggiore, Vicenza.', l: 'Aria pulita, alla pressione giusta, con l\'olio che serve. Da 1/8 a 1 pollice.', img: 'frl', alt: 'Gruppo FRL Airtech arancione con manometro',
    gruppi: [{ n: 'Serie Airtech', t: 'In tecnopolimero, modulare. Colori blu, nero, arancione e grigio chiaro.', p: [
      { id: 'regolatore', n: 'Regolatore AT-R', t: 'Tiene costante la pressione a valle, qualunque sia quella in arrivo.', d: [['Ingresso', 'fino a 18 bar'], ['Regolazione', '0-12 bar'], ['Portata a 6 bar', '850 / 2600 / 4600 Nl/min'], ['Attacchi', 'da 1/8 a 1″']] },
      { id: 'filtro', n: 'Filtro regolatore AT-FRM', t: 'Toglie impurità e condensa, poi regola la pressione.', d: [['Ingresso', 'fino a 18 bar'], ['Filtrazione', '20 µm, a richiesta 4 o 50'], ['Portata a 6 bar', '850 / 2600 / 4600 Nl/min'], ['Attacchi', 'da 1/8 a 1″']] },
      { id: 'frl', n: 'Gruppo completo AT-FRL3M', t: 'Filtro, regolatore e lubrificatore, sempre in questo ordine.', d: [['Ingresso', 'fino a 18 bar'], ['Filtrazione', '20 µm, a richiesta 4 o 50'], ['Portata a 6 bar', '400 / 2200 / 3700 Nl/min'], ['Attacchi', 'da 1/8 a 1″']] }] },
    { n: 'Serie Airjet', t: 'Compatta, per attacchi da 1/8 e 1/4.', p: [
      { id: 'airjet', n: 'Gruppo Airjet', t: 'Filtro regolatore e lubrificatore in due tazze.', d: [['Attacchi', '1/8 e 1/4'], ['Temperatura', 'fino a 50 °C a 10 bar']] },
      { id: 'lubrificatore', n: 'Lubrificatore AJ-L', t: 'Nebbia d\'olio regolata con vite micrometrica.', d: [['Ingresso', 'fino a 13 bar'], ['Portata a 6 bar', '710 Nl/min'], ['Tazza', '28 cm³'], ['Attacchi', '1/8 e 1/4']] }] }] },
  { id: 'aerografi-e-pistole', n: 'Aerografi e pistole', h: 'Aerografi e pistole ad aria compressa', tit: 'Aerografi e pistole ad aria compressa a Vicenza', desc: 'Aerografi HVLP per carrozzeria, pistole di gonfiaggio, soffiaggio, lavaggio, sabbiaggio e antirombo. Prodotti da F.lli Ghiotto a Montecchio Maggiore, Vicenza.', l: 'Per verniciare, gonfiare, soffiare, lavare, sabbiare e proteggere i sottoscocca.', img: 'infinity', alt: 'Aerografo Infinity HVLP con serbatoio superiore',
    gruppi: [
      { n: 'Aerografi', p: [
        { id: 'infinity', n: 'Infinity HVLP e SR', t: 'Il modello professionale per la carrozzeria, con manometro WIKA in dotazione.', d: [['Ugelli HVLP', '1,0 - 2,2 mm'], ['Ugelli SR', '1,0 - 2,5 mm'], [pr, '0,5-2 / 0,5-2,5 bar'], ['Aria a 2 bar', '400 / 300 Nl/min']], r: 'Ugello, ago e guarnizioni' },
        { id: 'the-first', n: 'The First', t: 'Alluminio lucidato e cromato, ago e duse in acciaio inox.', d: [[ug, '1,2 - 3 mm'], [se, '1000 o 600 cc'], ['Aria a 5 bar', '150-250 l/min'], [pr, '4-8 bar']], r: ri },
        { id: 'tfe', n: 'T.F.E.', t: 'Corpo nichelato antiscivolo, ago e duse in acciaio inox.', d: [[ug, '1,2 - 3 mm'], [se, '1000 o 600 cc'], ['Aria a 5 bar', '150-250 l/min'], [pr, '4-8 bar']], r: ri },
        { id: 'master', n: 'Master', t: 'Alluminio lucidato, ago in inox, testina e duse in ottone.', d: [[ug, '1,3 - 3 mm'], [se, '1000 o 600 cc'], ['Aria a 5 bar', '150-250 l/min'], [pr, '4-8 bar']], r: ri },
        { id: 'evolution', n: '28 Evolution', t: 'Versatile, con serbatoio sopra o sotto.', d: [[ug, '1 - 3 mm'], [se, '1000 o 500 cc'], ['Aria a 5 bar', '140-240 l/min'], [pr, '4-8 bar']], r: ri },
        { id: '28bp', n: '28BP', t: 'Bassa pressione ad aria libera: basta un compressore piccolo.', d: [[ug, '0,9 e 1,2 mm'], [se, '500 o 1000 cc'], [ar, '40-70 l/min'], [pr, 'fino a 3 bar']], r: 'Ugello e testina' },
        { id: 'top-gun', n: 'Top Gun', t: 'Mini aerografo per i ritocchi.', d: [[ug, '0,3 - 1 mm'], [se, '250 cc'], ['Aria a 5 bar', '50-100 l/min'], [pr, 'fino a 3 bar']], r: ri },
        { id: 'as', n: 'Aeropenna A1 e AS', t: 'Per artisti, modellisti e studenti.', d: [[ug, '0,2 e 0,3 mm'], [se, '7 cc'], [ar, '20 l/min'], [pr, '2-4 bar']], r: 'Ugello e ago' }] },
      { n: 'Gonfiaggio', p: [
        { id: '27gsp', n: '27GSP', t: 'Gonfia, scarica e controlla con la stessa leva. Un filtro interno ferma le impurità.', d: [[pr, '0-12 bar'], ['Corpo', 'nylon'], [gm, 'digitale o meccanico'], ['Testine', 'ruote singole o gemellate']], r: gz },
        { id: '27gs', n: '27GS', t: 'Corpo in alluminio nichelato, con sicurezza sull\'aria in entrata.', d: [[pr, '0-12 bar'], ['Corpo', 'alluminio nichelato']], r: gz },
        { id: '27g-digital', n: '27G Digital', t: 'La lettura è un numero, non una lancetta.', d: [[pr, '0-12 bar'], ['Corpo', 'alluminio'], [gm, 'digitale']], r: gz },
        { id: '27g', n: '27G', t: 'Con manometro WIKA, anche in versione CE omologata.', d: [[pr, '0-12 bar'], ['Corpo', 'alluminio'], [gm, 'Ø 63 mm']], r: gz }] },
      { n: 'Soffiaggio', p: [
        { id: '27a', n: '27A', t: 'La pistola di soffiaggio classica. C\'è anche il beccuccio in gomma antigraffio.', d: [['Corpo', 'alluminio']], r: 'Beccuccio' },
        { id: '27a1', n: '27A1 antinfortunistica', t: 'Per i reparti dove la sicurezza viene prima.', d: [['Corpo', 'alluminio']], r: 'Beccuccio' },
        { id: '27av', n: '27AV Venturi', t: 'I fori laterali richiamano aria: a parità di soffio ne serve solo il 25%.', d: [['Corpo', 'alluminio'], ['Aria amplificata', 'circa 1:4']], r: 'Ugello Venturi' },
        { id: '27p', n: '27P', t: 'Portata alta, uscita progressiva, molto silenziosa.', d: [['Corpo', 'Hostaform C'], ['Uscita', 'progressiva']], r: 'Beccuccio' }] },
      { n: 'Lavaggio, sabbiaggio, antirombo', p: [
        { id: '28a', n: '28A lavaggio', t: 'Beccuccio regolabile per lavare motori e pezzi.', d: [[se, '1 litro, acciaio verniciato']], r: 'Beccuccio e serbatoio' },
        { id: '28h', n: '28H sabbiaggio', t: 'Con tubo pescante, per superfici piccole e medie.', d: [[ar, sb], [pr, '6-8 bar'], ['Tubo', '3 m']], r: 'Ugello e tubo' },
        { id: 'sgs', n: 'SGS sabbiaggio', t: 'Per grandi superfici, con ugello in acciaio temperato.', d: [[ar, sb], [pr, '6-8 bar'], ['Ugello', 'Ø 6 mm'], [se, '1000 cc, acciaio']], r: 'Ugello in acciaio temperato' },
        { id: 'ag', n: 'AG antirombo', t: 'Stende il trattamento insonorizzante sotto la scocca.', d: [[ar, sb], [pr, '6-8 bar'], ['Ugello', 'Ø 6 mm'], [se, '1000 g']], r: 'Ugello e serbatoio' }] }] },
  { id: 'tubi-e-accessori', n: 'Tubi e accessori', h: 'Tubi e accessori per aria compressa', tit: 'Tubi e accessori per aria compressa | Vicenza', desc: 'Tubi in gomma, PVC e poliuretano, spirali, pressostati, manometri e kit per compressore. F.lli Ghiotto, Montecchio Maggiore, Vicenza.', l: 'Gomma, PVC, poliuretano e spirali. Poi pressostati, manometri e kit pronti.', img: 'instant-air', alt: 'Tubo a spirale blu con raccordo rapido',
    gruppi: [
      { n: 'Tubi', p: [
        { id: 'tubo-gomma', n: 'Gomma B3', t: 'Il tubo da officina, dalle misure piccole a 25 mm interni.', d: [['Misure', 'da 6x12 a 25x35 mm'], ['Esercizio', '15-20 bar'], ['Scoppio', '45-60 bar'], ['Rotoli', '50 o 100 m']] },
        { id: 'tubo-pvc', n: 'PVC retinato B4', t: 'Trasparente: si vede cosa passa.', d: [['Misure', 'da 5x10 a 30x39 mm'], ['Esercizio', '8-18 bar'], ['Scoppio', '24-54 bar'], ['Rotoli', '50 m']] },
        { id: 'tubo-pu', n: 'Poliuretano B9', t: 'Leggero, per postazioni e utensili a mano.', d: [['Misure', 'da 4x6 a 9x12 mm'], ['Esercizio', '20 bar'], ['Scoppio', '60 bar'], ['Rotoli', '100 m']] },
        { id: 'spirale', foto: 'instant-air', n: 'Spirali', t: 'In poliuretano o nylon, si allungano e tornano al loro posto.', d: [['Misure PU', '4x6, 6x8, 8x10 mm'], ['Lunghezze PU', '5, 10, 15 m'], ['Nylon', 'da 5 a 30 m']] }] },
      { n: 'Accessori', p: [
        { id: 'manometro', n: 'Manometri', t: 'Attacco radiale o posteriore, anche a norma CE.', d: [['Diametri', '40, 50, 60, 63, 80 mm'], ['Attacchi', '1/8 e 1/4']] },
        { id: 'kit', n: 'Kit per compressore', t: 'Aerografo, gonfiaggio, lavaggio, soffiaggio e spirale in una scatola.', d: [['Modelli', '28FD, 28FC, Mini, Hobby'], ['Per', 'hobbistica e fai da te']] }] }] }];
export const tutti = famiglie.flatMap((f) => f.gruppi.flatMap((g) => g.p.map((p) => ({ ...p, f: f.id, fn: f.n, g: g.n }))));
export const uno = (id: string) => tutti.find((p) => p.id === id)!;
// Il catalogo elenca questi diametri di ugello, in millimetri.
export const ugelli = [.2, .3, .5, .7, .9, 1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.2, 2.5, 3];
// Settore -> lavoro -> prodotto consigliato e alternative.
export const settori: { id: string; n: string; t: string; lavori: [string, string, string[]][] }[] = [
  { id: 'carrozzerie', n: 'Carrozzerie', t: 'Finitura, ritocchi, antirombo. Con aria pulita e pressione sotto controllo.', lavori: [['Verniciare la carrozzeria', 'infinity', ['the-first', 'tfe']], ['Fare un ritocco', 'top-gun', ['as']], ['Stendere l\'antirombo', 'ag', []], ['Togliere la ruggine', '28h', ['sgs']], ['Pulire l\'aria prima della pistola', 'filtro', ['regolatore']]] },
  { id: 'officine', n: 'Officine e gommisti', t: 'Gonfiare, soffiare e lavare tutto il giorno, con attrezzi che reggono.', lavori: [['Gonfiare pneumatici', '27gsp', ['27g-digital', '27gs']], ['Soffiare via polvere e trucioli', '27a1', ['27a', '27p']], ['Lavare pezzi e motori', '28a', []], ['Cambiare attrezzo in sicurezza', 'air-safety', ['high-quality']], ['Alimentare gli utensili', 'frl', ['airjet']]] },
  { id: 'industria', n: 'Industria', t: 'Impianti, linee e postazioni: meno sprechi d\'aria e collegamenti sicuri.', lavori: [['Trattare l\'aria in linea', 'frl', ['filtro', 'regolatore']], ['Consumare meno aria', '27av', ['27p']], ['Sabbiare grandi superfici', 'sgs', ['28h']], ['Sganciare senza colpi di pressione', 'air-safety', []], ['Portare aria alle postazioni', 'tubo-pu', ['tubo-gomma', 'spirale']]] },
  { id: 'hobbistica', n: 'Hobbistica', t: 'Bastano un compressore di casa e l\'attrezzo adatto.', lavori: [['Verniciare con un compressore piccolo', '28bp', ['evolution']], ['Decorare modelli', 'as', ['top-gun']], ['Avere tutto in una scatola', 'kit', []], ['Gonfiare gomme e palloni', '27g', []], ['Soffiare in fretta', 'instant-air', ['27a']]] }];
