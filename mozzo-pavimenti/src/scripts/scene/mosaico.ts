// Un unico mucchio di tessere che si ricompone: stella, fiore, rosa dei venti, un nome.
import gsap from 'gsap';
import { campo, caso, tela } from '../../pavimento/motore';
import { forme } from '../../pavimento/disegni';
import { colore, miscele } from '../../pavimento/materiali';
interface T { x: number; y: number; c: number[]; r: number }
export default async function (el: HTMLElement) {
  const cv = el.querySelector('canvas')!, c = cv.getContext('2d', { alpha: false })!; await Promise.all([document.fonts.load('80px Yesteryear')]).catch(() => {});
  const N = 3000, R = caso(11), ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches, passo = 27, G = 560; // il disegno è campionato su una griglia di 27 mm
  const seme = Array.from({ length: N }, () => ({ a: (R() - .5) * .5, k: (R() - .5) * .26, q: [R(), R(), R(), R()], d: R() }));
  const tav: Record<string, [string, string, string]> = { stella: ['rosso', 'bianco', 'oro'], fiore: ['nero', 'oro', 'rosso'], rosa: ['nero', 'bianco', 'oro'], gigli: ['nero', 'bianco', 'oro'], nome: ['nero', 'bianco', 'oro'] };
  const cache = new Map<string, T[]>();
  function punti(id: string, nome = ''): T[] { // legge il colore della forma al centro di ogni tessera
    const ch = id + nome, g = cache.get(ch); if (g) return g; const n = 74, lato = n * passo, t = tela(G), k = G / lato, x = t.getContext('2d', { willReadFrequently: true })!; x.translate(G / 2, G / 2); x.scale(k, k); const [a, b, d] = tav[id]; forme[id](x, id === 'nome' ? lato * .335 : lato * .43, ((q: string) => q) as any, { a: colore(a), b: colore(b), c: colore(d) }, nome);
    const px = x.getImageData(0, 0, G, G).data, o: T[] = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const X = Math.round(((i + .5) * G) / n), Y = Math.round(((j + .5) * G) / n), h = (Y * G + X) * 4; if (px[h + 3] > 130) o.push({ x: (i + .5 - n / 2) / n, y: (j + .5 - n / 2) / n, c: [px[h], px[h + 1], px[h + 2]], r: 0 }); }
    // ordinate dal centro, così il disegno cresce verso l'esterno
    o.sort((p, q) => p.x * p.x + p.y * p.y - q.x * q.x - q.y * q.y); cache.set(ch, o); return o;
  }
  const st = seme.map((s) => { const a = s.d * 6.28, d = .56 + s.q[0] * .5; return { x: Math.cos(a) * d, y: Math.sin(a) * d, c: [190, 170, 150], r: 0 }; }); let da: T[] = st, verso: T[] = st, S = 0, fondo: HTMLCanvasElement | null = null, tw: gsap.core.Tween | undefined; const o = { t: 1 };
  const meta = (id: string, nome?: string) => { const p = punti(id, nome), out: T[] = []; for (let i = 0; i < N; i++) { if (i < p.length) out.push(p[i]); else { const s = seme[i], a = s.d * 6.28 + i, d = .53 + s.q[1] * .35; out.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, c: [0, 0, 0], r: 1 }); } } return out; };
  const colori = ['#bd5f3b', '#e9dccf', '#262224', '#90999d', '#dd9573'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  function misura() { const r = cv.getBoundingClientRect(), s = Math.round(r.width * Math.min(devicePixelRatio || 1, 2)); if (!s || s === S) return; S = cv.width = cv.height = s; fondo = tela(s); const x = fondo.getContext('2d', { alpha: false })!, p = x.createPattern(campo(miscele.find((m) => m.id === 'pesca')!, 'media', s / 2000), 'repeat')!; x.fillStyle = p; x.fillRect(0, 0, s, s); disegna(); }
  function disegna() {
    if (!fondo) return; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(fondo, 0, 0); const l = (S * .92) / 74, k = o.t;
    for (let i = N - 1; i >= 0; i--) {
      const a = da[i], b = verso[i], s = seme[i], rit = .45 * (i / N) + .1 * s.d, u = Math.max(0, Math.min(1, (k - rit) / .45)), e = u * u * (3 - 2 * u), sol = Math.sin(e * 3.1416); if (a.r && b.r && (e === 0 || e === 1)) continue;
      const ang = sol * (s.q[2] - .5) * 1.5, x = S / 2 + (a.x + (b.x - a.x) * e + sol * (s.q[1] - .5) * .1) * S * .92, y = S / 2 + (a.y + (b.y - a.y) * e + sol * (s.q[3] - .7) * .14) * S * .92, z = l * (1 + sol * .55) * .5, ca = a.r ? colori[i % 5] : a.c, cb = b.r ? colori[i % 5] : b.c, f = 1 + s.k, co = Math.cos(ang), si = Math.sin(ang);
      const op = (a.r ? e : 1) * (b.r ? 1 - e : 1); if (op < .03) continue; if (sol > .06) { c.globalAlpha = .22 * op; c.fillStyle = '#3a2418'; c.fillRect(x - z + sol * l * .9, y - z + sol * l * 1.3, z * 2, z * 2); } c.globalAlpha = op;
      c.fillStyle = `rgb(${(ca[0] + (cb[0] - ca[0]) * e) * f | 0} ${(ca[1] + (cb[1] - ca[1]) * e) * f | 0} ${(ca[2] + (cb[2] - ca[2]) * e) * f | 0})`; c.beginPath(); for (let h = 0; h < 4; h++) { const w = .72 + s.q[h] * .26, px = (h === 0 || h === 3 ? -1 : 1) * z * w, py = (h < 2 ? -1 : 1) * z * (.72 + s.q[(h + 1) % 4] * .26), X = x + px * co - py * si, Y = y + px * si + py * co; h ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.fill();
    } c.globalAlpha = 1;
  }
  const bot = [...el.querySelectorAll<HTMLButtonElement>('[data-figura]')], campoNome = el.querySelector<HTMLInputElement>('input')!; let ora = '';
  function vai(id: string, nome = 'Rocca') { const ch = id + nome; if (ch === ora) return; tw?.progress(1); ora = ch; da = verso; verso = meta(id, id === 'nome' ? nome : ''); bot.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.figura === id))); o.t = 0; tw = gsap.to(o, { t: 1, duration: ridotto ? .01 : 2.3, ease: 'none', onUpdate: disegna }); }
  let auto: ReturnType<typeof setInterval> | undefined; const giro = ['stella', 'fiore', 'rosa', 'nome']; let g = 0;
  const smetti = () => { clearInterval(auto); auto = undefined; giro.length = 0; };
  bot.forEach((b) => b.addEventListener('click', () => { smetti(); vai(b.dataset.figura!, campoNome.value.trim() || 'Rocca'); })); let at: ReturnType<typeof setTimeout>;
  campoNome.addEventListener('input', () => { smetti(); clearTimeout(at); at = setTimeout(() => vai('nome', campoNome.value.trim() || 'Rocca'), 450); });
  misura(); new ResizeObserver(misura).observe(cv);
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!ora) vai(giro[0] ?? 'stella'); if (giro.length && !ridotto) auto ??= setInterval(() => { if (giro.length) vai(giro[++g % giro.length]); }, 4600); } else { clearInterval(auto); auto = undefined; } }, { threshold: .35 }).observe(cv);
}
