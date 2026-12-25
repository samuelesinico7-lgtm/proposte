import { tutti } from '../data/prodotti';
const c = (x: string) => `"${x.replace(/"/g, '""')}"`;
export const GET = () => { const v = [...new Set(tutti.flatMap((p) => p.d.map((d) => d[0])))], r = [['Famiglia', 'Gruppo', 'Modello', ...v, 'Ricambi'], ...tutti.map((p) => [p.fn, p.g, p.n, ...v.map((k) => p.d.find((d) => d[0] === k)?.[1] || ''), p.r || ''])]; return new Response('\uFEFF' + r.map((x) => x.map(c).join(';')).join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } }); };
