// Miscele e colori: letti a occhio dalle fotografie dei lavori di Mozzo, non sono nomi di marmi.
export interface Miscela { id: string; nome: string; foto: string; fondo: string; marmi: [string, number][] }
export const miscele: Miscela[] = [
  { id: 'bruno', nome: 'Bruno e avorio', foto: 'restauro-dopo', fondo: '#7d5633', marmi: [['#ead9b8', 40], ['#2a211c', 18], ['#5f3f26', 16], ['#b48a58', 16], ['#a9a396', 10]] },
  { id: 'rosso', nome: 'Rosso mattone', foto: '22', fondo: '#b8775a', marmi: [['#a9472a', 34], ['#cd7a52', 24], ['#e9d0b6', 22], ['#7a2f1e', 12], ['#f2e8d9', 8]] },
  { id: 'oro', nome: 'Giallo oro', foto: '13', fondo: '#b98b4c', marmi: [['#d39535', 32], ['#9a5723', 20], ['#f0dfb9', 24], ['#6d4322', 12], ['#e2b25c', 12]] },
  { id: 'pesca', nome: 'Pesca e bianco', foto: 'disegno-7', fondo: '#e6c6a4', marmi: [['#f6efe2', 46], ['#d9873f', 22], ['#b65c33', 14], ['#edbf8c', 18]] },
  { id: 'corallo', nome: 'Corallo e nero', foto: 'disegni', fondo: '#c49c86', marmi: [['#bd5f3b', 34], ['#e9dccf', 30], ['#262224', 16], ['#90999d', 12], ['#dd9573', 8]] },
  { id: 'bianco', nome: 'Bianco', foto: '10', fondo: '#dedcd5', marmi: [['#f5f4f0', 58], ['#c9c7bf', 18], ['#9c9a92', 10], ['#846a52', 5], ['#4c4e4c', 5], ['#e7dcc6', 4]] },
  { id: 'avorio', nome: 'Avorio e verde', foto: 'disegno-2', fondo: '#e2dfd0', marmi: [['#f3f1e8', 62], ['#a9a98b', 14], ['#4b5c46', 8], ['#c2ad83', 10], ['#7c5b40', 6]] },
  { id: 'grigio', nome: 'Grigio e nero', foto: 'disegno-5', fondo: '#aeadab', marmi: [['#efefed', 44], ['#353434', 24], ['#7b7978', 22], ['#c9c5be', 10]] },
];
export const marmi: { id: string; nome: string; c: string }[] = [
  { id: 'bianco', nome: 'Bianco', c: '#efece2' }, { id: 'nero', nome: 'Nero', c: '#2a2624' }, { id: 'rosso', nome: 'Rosso', c: '#8f3b24' }, { id: 'oro', nome: 'Oro', c: '#d0973c' },
  { id: 'verde', nome: 'Verde', c: '#41594a' }, { id: 'grigio', nome: 'Grigio', c: '#8c8d8a' }, { id: 'bruno', nome: 'Bruno', c: '#5d3c27' },
];
export const colore = (id: string) => marmi.find((m) => m.id === id)?.c ?? '#2a2624';
export const grane = [{ id: 'fine', nome: 'Fine' }, { id: 'media', nome: 'Media' }, { id: 'grossa', nome: 'Grossa' }];
export const bordi = [{ id: 'nessuno', nome: 'Senza' }, { id: 'filetto', nome: 'Filetto' }, { id: 'fascia', nome: 'Fascia' }, { id: 'sagomata', nome: 'Sagomata' }, { id: 'greca', nome: 'Greca' }, { id: 'volute', nome: 'Volute' }];
export const decori = [{ id: 'nessuno', nome: 'Senza' }, { id: 'rosa', nome: 'Rosa dei venti' }, { id: 'stella', nome: 'Stella' }, { id: 'fiore', nome: 'Fiore' }, { id: 'gigli', nome: 'Corolla' }, { id: 'nome', nome: 'Il vostro nome' }];
export const esterni = [
  { id: 'ciottoli', nome: 'Ciottoli di fiume', foto: 'ciottolati-2', stile: 'ciottoli', fondo: '#6f6c62', marmi: [['#b9b6a6', 34], ['#8d8c80', 24], ['#d9d5c4', 20], ['#5c5d58', 14], ['#a08f76', 8]] as [string, number][] },
  { id: 'scuri', nome: 'Ciottoli scuri', foto: 'ciottoli-4', stile: 'ciottoli', fondo: '#3b3834', marmi: [['#6d675d', 36], ['#4a4742', 26], ['#938b7c', 20], ['#2f2e2c', 10], ['#b0a48f', 8]] as [string, number][] },
  { id: 'incerta', nome: 'Opera incerta', foto: 'opera-incerta', stile: 'incerta', fondo: '#3f3b3b', marmi: [['#dcd5cf', 46], ['#cdc3bd', 28], ['#e9e5e0', 26]] as [string, number][] },
  { id: 'ghiaino', nome: 'Ghiaino lavato', foto: '', stile: 'ghiaino', fondo: '#9b9382', marmi: [['#cfc8b6', 34], ['#a89c86', 26], ['#e6e0d2', 18], ['#6f675a', 14], ['#b48d6b', 8]] as [string, number][] },
];
export const bordiEsterni = [{ id: 'nessuno', nome: 'Senza' }, { id: 'corsie', nome: 'Corsie in pietra' }, { id: 'cotto', nome: 'Cordolo in cotto' }];
export const decoriEsterni = [{ id: 'nessuno', nome: 'Senza' }, { id: 'stella8', nome: 'Stella di ciottoli' }, { id: 'rombo', nome: 'Rombo in cotto' }];
