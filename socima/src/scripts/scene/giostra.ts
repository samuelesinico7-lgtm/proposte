// La giostra: aprendo la pressione i cilindri si allungano e alzano i bracci, come nelle macchine vere fornite dall'azienda.
import gsap from 'gsap';

type P3 = [number, number, number];
const BRACCI = 8, COL = ['#ffd23f', '#ffffff', '#3aa7e8', '#ffd23f', '#ffffff', '#3aa7e8', '#ffd23f', '#3aa7e8'];

export default function (el: HTMLElement) {
  const cv = el.querySelector('canvas')!, c = cv.getContext('2d')!, r = el.querySelector<HTMLInputElement>('input')!, ago = el.querySelector<SVGElement>('[data-ago]')!, bar = el.querySelector('[data-bar]')!;
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s = { bar: 0, alza: 0, giro: 0.35, vel: 0 };
  let W = 0, H = 0, S = 1, vivo = true, toccato = false, prima = 0;

  const misura = () => { const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0); S = Math.min(W / 8.4, H / 6.5); };
  // Vista leggermente dall'alto, con un po' di prospettiva.
  const T = 0.27, cT = Math.cos(T), sT = Math.sin(T);
  const pr = ([x, y, z]: P3): [number, number, number] => { const d = z * cT - y * sT, k = 15 / (15 + d); return [W / 2 + x * S * k, H - 1.3 * S - (y * cT + z * sT) * S * k, k * S]; };
  const linea = (a: P3, b: P3, w: number, col: string, cap: CanvasLineCap = 'round') => { const p = pr(a), q = pr(b); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.lineWidth = (w * (p[2] + q[2])) / 2; c.lineCap = cap; c.strokeStyle = col; c.stroke(); };
  const disco = (y: number, R: number, col: string) => { const p = pr([0, y, 0]); c.beginPath(); c.ellipse(p[0], p[1], R * p[2], R * p[2] * sT * 1.04, 0, 0, 7); c.fillStyle = col; c.fill(); };
  const tubo = (y0: number, y1: number, R0: number, R1: number, a: string, b: string, t: string) => {
    const p = pr([0, y0, 0]), q = pr([0, y1, 0]), g = c.createLinearGradient(p[0] - R0 * S, 0, p[0] + R0 * S, 0); g.addColorStop(0, b); g.addColorStop(0.32, a); g.addColorStop(1, b);
    c.beginPath(); c.moveTo(p[0] - R0 * p[2], p[1]); c.lineTo(q[0] - R1 * q[2], q[1]); c.lineTo(q[0] + R1 * q[2], q[1]); c.lineTo(p[0] + R0 * p[2], p[1]); c.ellipse(p[0], p[1], R0 * p[2], R0 * p[2] * sT, 0, 0, Math.PI); c.fillStyle = g; c.fill(); disco(y1, R1, t);
  };
  const mix = (a: P3, b: P3, t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const braccio = (i: number) => {
    const an = s.giro + (i * 2 * Math.PI) / BRACCI, ux = Math.cos(an), uz = Math.sin(an), f = -0.34 + s.alza * 0.98 + (s.alza > 0.05 ? Math.sin(s.giro * 3 + i * 1.7) * 0.035 : 0), L = 2.75;
    const at = (q: number, y = 0): P3 => [ux * (0.42 + q * Math.cos(f)), 2.55 + q * Math.sin(f) + y, uz * (0.42 + q * Math.cos(f))];
    const giu: P3 = [ux * 0.62, 0.72, uz * 0.62], su = at(1.12, -0.06), lung = Math.hypot(su[0] - giu[0], su[1] - giu[1], su[2] - giu[2]), can = mix(giu, su, Math.min(0.94, 1.02 / lung));
    const e = at(L), t: P3 = [-uz, 0, ux], g0: P3 = [e[0], e[1] - 0.42, e[2]];
    linea(at(0), at(L), 0.23, '#e9e4d8'); linea(at(0.1, 0.055), at(L - 0.1, 0.055), 0.06, '#ffffff');
    for (let k = 1; k < 9; k++) { const p = pr(at((L * k) / 9)); c.beginPath(); c.arc(p[0], p[1], 0.047 * p[2], 0, 7); c.fillStyle = (k + Math.floor(s.giro * 5)) % 2 ? '#ffd23f' : '#cf0d15'; c.fill(); }
    linea(giu, su, 0.085, '#f7f8f9'); linea(giu, can, 0.31, '#8f979f', 'butt'); linea(giu, can, 0.19, '#cbd1d6', 'butt'); linea(mix(giu, can, 0.02), mix(giu, can, 0.98), 0.055, '#f3f5f6', 'butt'); linea(mix(giu, can, 0.93), can, 0.36, '#4e565e', 'butt'); linea(giu, mix(giu, can, 0.08), 0.36, '#4e565e', 'butt');
    linea(e, g0, 0.07, '#5b636b');
    const a = (k: number, y = 0): P3 => [g0[0] + t[0] * k, g0[1] + y, g0[2] + t[2] * k];
    linea(a(-0.12, 0.02), a(-0.12, 0.3), 0.2, '#3b2a22'); { const p = pr(a(-0.12, 0.36)); c.beginPath(); c.arc(p[0], p[1], 0.15 * p[2], 0, 7); c.fillStyle = ['#f1c9a5', '#8d5b3d', '#e3a97c'][i % 3]; c.fill(); c.beginPath(); c.arc(p[0], p[1] - 0.03 * p[2], 0.155 * p[2], Math.PI, 0); c.fillStyle = ['#4a2c17', '#17120f', '#a8641f'][i % 3]; c.fill(); }
    linea(a(-0.62, 0.2), a(-0.5, -0.05), 0.12, COL[i]); linea(a(-0.45, -0.1), a(0.5, -0.1), 0.44, 'rgb(0 0 0 / .22)'); linea(a(-0.45, -0.05), a(0.5, -0.05), 0.42, COL[i]); linea(a(-0.4, 0.05), a(0.42, 0.05), 0.07, 'rgb(255 255 255 / .55)'); { const p = pr(a(0.62, -0.05)); c.beginPath(); c.arc(p[0], p[1], 0.1 * p[2], 0, 7); c.fillStyle = '#1d2126'; c.fill(); }
  };
  const disegna = () => {
    c.clearRect(0, 0, W, H); disco(-0.03, 3.95, 'rgb(0 0 0 / .16)'); disco(0.05, 3.7, '#a90910'); disco(0.12, 3.62, '#e8e4db');
    const n = [...Array(BRACCI).keys()].map((i) => ({ i, z: Math.sin(s.giro + (i * 2 * Math.PI) / BRACCI) })).sort((a, b) => b.z - a.z);
    for (const { i } of n) { const an = s.giro + (i * 2 * Math.PI) / BRACCI, f = -0.34 + s.alza * 0.98, d = 0.42 + 2.75 * Math.cos(f), p = pr([Math.cos(an) * d, 0.13, Math.sin(an) * d]), k = 1 - s.alza * 0.35; c.beginPath(); c.ellipse(p[0], p[1], 0.62 * p[2] * k, 0.2 * p[2] * k, 0, 0, 7); c.fillStyle = `rgb(60 30 20 / ${0.3 * k})`; c.fill(); }
    n.filter((x) => x.z > 0.02).forEach((x) => braccio(x.i));
    tubo(0.12, 0.62, 1.0, 0.85, '#3aa7e8', '#1b6da6', '#1b6da6'); tubo(0.62, 2.45, 0.42, 0.42, '#3aa7e8', '#17608f', '#17608f'); tubo(2.35, 2.72, 0.62, 0.62, '#ffe07a', '#d99a10', '#ffd23f'); tubo(2.72, 3.5, 0.5, 0.06, '#ffffff', '#c9ccd0', '#fff');
    { const p = pr([0, 3.56, 0]); c.beginPath(); c.arc(p[0], p[1], 0.13 * p[2], 0, 7); c.fillStyle = '#ffd23f'; c.fill(); }
    n.filter((x) => x.z <= 0.02).forEach((x) => braccio(x.i));
  };
  const scrivi = () => { bar.textContent = s.bar.toFixed(1).replace('.', ','); ago.setAttribute('transform', `rotate(${-135 + (s.bar / 10) * 270} 50 50)`); r.style.setProperty('--k', (s.bar / 8) * 100 + '%'); r.setAttribute('aria-valuetext', `${s.bar.toFixed(1).replace('.', ',')} bar`); };
  // Sotto i 2 bar l'aria non basta a sollevare il peso: poi i bracci salgono in proporzione.
  const mira = () => Math.min(1, Math.max(0, (s.bar - 2) / 4.4));
  const passo = (_t: number, dt: number) => { if (!vivo) return; const d = Math.min(0.05, dt / 1000); s.alza += (mira() - s.alza) * Math.min(1, d * 2.6); s.vel += ((s.alza > 0.06 ? 0.62 : 0) - s.vel) * Math.min(1, d * 1.1); s.giro += s.vel * d; disegna(); };
  const imposta = (v: number) => { s.bar = v; scrivi(); if (fermo) { s.alza = mira(); disegna(); } };

  misura(); imposta(fermo ? 6 : 0); r.value = String(s.bar); disegna();
  new ResizeObserver(() => { misura(); disegna(); }).observe(cv);
  r.addEventListener('input', () => { toccato = true; gsap.killTweensOf(s); imposta(Number(r.value)); });
  if (fermo) return;
  new IntersectionObserver(([e]) => (vivo = e.isIntersecting)).observe(cv);
  gsap.ticker.add((t, dt) => { const n = innerWidth < 700 ? 2 : 1; if (++prima % n === 0) passo(t, dt * n); });
  gsap.to(s, { bar: 6, duration: 2.6, delay: 0.7, ease: 'power1.inOut', onUpdate: () => { if (!toccato) { r.value = String(s.bar); scrivi(); } } });
}
