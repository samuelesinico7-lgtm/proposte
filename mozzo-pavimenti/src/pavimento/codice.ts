// La composizione sta tutta nell'indirizzo, così si può inviare a un'altra persona.
import { base, stanze, type Scelta } from './pavimento';
import { bordi, bordiEsterni, decori, decoriEsterni, esterni, grane, marmi, miscele } from './materiali';
const chiavi: [keyof Scelta, string][] = [['stanza', 's'], ['miscela', 'm'], ['grana', 'g'], ['bordo', 'b'], ['cb', 'cb'], ['decoro', 'd'], ['cd', 'cd'], ['ce', 'ce'], ['nome', 'n'], ['lucido', 'l'], ['seme', 'v']];
export const inCodice = (s: Scelta) => { const p = new URLSearchParams(); for (const [k, c] of chiavi) if (k !== 'nome' || s.decoro === 'nome') p.set(c, String(s[k])); if (s.miscela === 'mia' && s.mia) { p.set('x', s.mia.map(([c, q]) => c.slice(1) + '-' + q).join('_')); p.set('f', (s.fondo ?? '#d8d2c4').slice(1)); } return p.toString(); };
export function daCodice(h: string): Scelta { // accetta solo valori conosciuti
  const p = new URLSearchParams(h.replace(/^#/, '')), s: Scelta = { ...base }, uno = (c: string, l: string[], d: string) => { const v = p.get(c); return v && l.includes(v) ? v : d; }, ids = (l: { id: string }[]) => l.map((x) => x.id); s.stanza = uno('s', Object.keys(stanze), s.stanza); const f = stanze[s.stanza].fuori, col = ids(marmi);
  s.miscela = uno('m', f ? ids(esterni) : [...ids(miscele), 'mia'], f ? 'ciottoli' : s.miscela); s.grana = uno('g', ids(grane), s.grana); s.bordo = uno('b', ids(f ? bordiEsterni : bordi), f ? 'corsie' : s.bordo); s.decoro = uno('d', ids(f ? decoriEsterni : decori), f ? 'stella8' : s.decoro); s.cb = uno('cb', col, s.cb); s.cd = uno('cd', col, s.cd); s.ce = uno('ce', col, s.ce); s.nome = (p.get('n') ?? s.nome).slice(0, 12); s.lucido = Math.max(0, Math.min(100, Number(p.get('l') ?? s.lucido) || 0)); s.seme = Math.max(1, Math.min(9, Math.round(Number(p.get('v')) || 1)));
  if (s.miscela === 'mia') { const x = (p.get('x') ?? '').split('_').map((q) => q.match(/^([0-9a-f]{6})-(\d{1,3})$/)).filter(Boolean).map((q) => ['#' + q![1], Number(q![2])] as [string, number]).filter((q) => q[1] > 0).slice(0, 8); if (x.length) { s.mia = x; s.fondo = /^[0-9a-f]{6}$/.test(p.get('f') ?? '') ? '#' + p.get('f') : '#d8d2c4'; } else s.miscela = base.miscela; }
  return s;
}
// La stessa composizione in una frase sola, per il riepilogo sotto i comandi.
export function inFrase(s: Scelta): string {
  const f = stanze[s.stanza].fuori, n = (l: { id: string; nome: string }[], i: string) => nome(l, i), q = f ? [n(esterni, s.miscela)] : [(s.miscela === 'mia' ? 'miscela vostra' : n(miscele, s.miscela)) + ` a grana ${n(grane, s.grana)}`]; const b: Record<string, string> = { filetto: 'filetto', fascia: 'fascia', sagomata: 'fascia sagomata', greca: 'greca', volute: 'volute', corsie: 'corsie in pietra', cotto: 'bordo in cotto' };
  if (s.bordo !== 'nessuno') q.push(b[s.bordo] + (f ? '' : ` in marmo ${n(marmi, s.cb)}`)); if (s.decoro !== 'nessuno') q.push(s.decoro === 'nome' ? `nome «${s.nome}»` : n(f ? decoriEsterni : decori, s.decoro)); const t = q.join(', '); return t[0].toUpperCase() + t.slice(1) + (f ? '.' : `. Finitura ${s.lucido > 66 ? 'lucida' : s.lucido > 33 ? 'satinata' : 'opaca'}.`);
}
const nome = (l: { id: string; nome: string }[], i: string) => l.find((x) => x.id === i)?.nome.toLowerCase() ?? i;
export function aParole(s: Scelta, tuttiMarmi: { nome: string; c: string }[] = []): string[] {
  const f = stanze[s.stanza].fuori, r = [`Ambiente: ${stanze[s.stanza].nome.toLowerCase()}`]; if (f) r.push(`Pavimento: ${nome(esterni, s.miscela)}`); else r.push(s.miscela === 'mia' ? `Miscela propria: ${(s.mia ?? []).map(([c, q]) => `${tuttiMarmi.find((m) => m.c === c)?.nome.toLowerCase() ?? c} ${q}`).join(', ')}` : `Miscela: ${nome(miscele, s.miscela)}`, `Grana: ${nome(grane, s.grana)}`);
  r.push(`Bordo: ${nome(f ? bordiEsterni : bordi, s.bordo)}${!f && s.bordo !== 'nessuno' ? ', ' + nome(marmi, s.cb) : ''}`, `Decoro: ${nome(f ? decoriEsterni : decori, s.decoro)}${s.decoro === 'nome' ? ` «${s.nome}»` : ''}${!f && s.decoro !== 'nessuno' ? `, ${nome(marmi, s.cd)} e ${nome(marmi, s.ce)}` : ''}`); if (!f) r.push(`Finitura: ${s.lucido > 66 ? 'lucida' : s.lucido > 33 ? 'satinata' : 'opaca'}`); return r;
}
