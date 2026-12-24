import dati from './articoli.json';
/** codice, famiglia, materiale, nome italiano, nome inglese, grammi, centimetri, millimetri */
export type Riga = [string, string, string, string, string, number, number, number];
export const articoli = dati as Riga[];
/** Articoli di una famiglia; «mesh» ed «ebano» raccolgono anche quelli delle altre. */
export const righe = (k: string) => articoli.filter((r) => r[1] === k || r[2] === k);
