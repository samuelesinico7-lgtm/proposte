/** Misure standard pubblicate da Eltech: da, a, tolleranza, allungamento. */
export const fasce: [number, number, string, string][] = [[0.1, 0.15, '+0,001 / -0,002 mm', '18%'], [0.151, 0.21, '+0,001 / -0,002 mm', '20%'], [0.211, 0.31, '+0,001 / -0,002 mm', '23%'], [0.311, 0.4, '+0,001 / -0,002 mm', '25%']];
export const grosso: [number, number, string, string] = [1.2, 2.92, '± 2%', 'min. 20%'];
export const diametri = [0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.35, 0.4, 1.2, 1.6, 2, 2.5, 2.92];
/** Densità del rame, in grammi per centimetro cubo. */
export const rame = 8.89;
export const sezione = (d: number) => (Math.PI * d * d) / 4;
export const kgKm = (d: number) => sezione(d) * rame;
export const fascia = (d: number) => (d >= 1.2 ? grosso : fasce.find((f) => d <= f[1] + 1e-9) ?? fasce[3]);
export const it = (v: number, min = 0, max = min) => v.toLocaleString('it-IT', { minimumFractionDigits: min, maximumFractionDigits: max });
/** Tre cifre significative, senza notazione scientifica. */
export const tre = (v: number) => { const c = Math.max(0, 2 - Math.floor(Math.log10(v))); return it(v, 0, Math.min(c, 5)); };
