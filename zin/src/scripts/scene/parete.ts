import gsap from 'gsap';
// Il mobile viene ricalcolato a ogni movimento: numero di moduli, fianchi, ripiani e ante seguono il soffitto. Misure in centimetri.
type Stato = { w: number; l: number; r: number };
const LIM: Record<keyof Stato, [number, number]> = { w: [180, 500], l: [90, 300], r: [90, 300] };
export default function (el: HTMLElement) {
  const svg = el.querySelector('svg')!, defs = svg.querySelector('defs')!, D = svg.querySelector('[data-d]')!, MA = [...svg.querySelectorAll<SVGGElement>('[data-m]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, id = 'p' + Math.random().toString(36).slice(2, 7);
  const s: Stato = { w: 470, l: 270, r: 150 }; let tipo = el.dataset.tipo!, legno = 'rovere', scelta: keyof Stato = 'l', W = 0, H = 0, u = 1, x0 = 0, fl = 0;
  const SC = [...el.querySelectorAll<HTMLButtonElement>('[data-s]')], cur = el.querySelector<HTMLInputElement>('.reg input')!, tel = matchMedia('(max-width: 860px)'), NOMI = { l: 'Altezza a sinistra', r: 'Altezza a destra', w: 'Larghezza' };
  const caso = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const X = (x: number) => +(x0 + x * u).toFixed(1), Y = (y: number) => +(fl - y * u).toFixed(1), P = (p: number[][], f: string, e = '') => `<path d="M${p.map(([x, y]) => X(x) + ' ' + Y(y)).join('L')}Z" fill="${f}" ${e}/>`, R = (x: number, y: number, w: number, h: number, f: string, e = '') => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, e);
  function trame() { defs.innerHTML = legno === 'laccato' ? '' : [0, 1, 2].map((i) => `<pattern id="${id}${i}" patternUnits="userSpaceOnUse" x="${x0 + i * 47 * u}" y="${fl + i * 83 * u}" width="${220 * u}" height="${300 * u}"><image href="${el.dataset.img}${legno}.webp" width="${220 * u}" height="${300 * u}" preserveAspectRatio="none"/></pattern>`).join(''); }
  function disegna() {
    const { w, l, r } = s, top = (x: number) => l + (r - l) * x / w, n = Math.max(3, Math.round(w / 62)), m = w / n, t = 2, L = (i: number) => legno === 'laccato' ? ['#eeeae5', '#f3f0ec', '#e9e5e0'][i % 3] : `url(#${id}${i % 3})`; let o = P([[0, 0], [w, 0], [w, r], [0, l]], '#fff');
    const pieno = (i: number) => tipo === 'armadio' || (tipo === 'misto' && i % 3 !== 1), B = ['#cd1910', '#100e0e', '#e8e1d9', '#8b8683', '#b9a48e', '#cd1910', '#3b3533'];
    for (let i = 0; i < n; i++) { const a = i * m, b = a + m, ta = top(a), tb = top(b), bas = Math.min(ta, tb), Q = i + 7;
      o += P([[a, 7], [b, 7], [b, tb], [a, ta]], L(i)); const q = (d: number) => [[a + d, 7 + d], [b - d, 7 + d], [b - d, top(b - d) - d * 1.3], [a + d, top(a + d) - d * 1.3]];
      if (pieno(i)) { o += P(q(.35), 'none', 'stroke="#100e0e" stroke-opacity=".5" stroke-width="1.3"'); const hz = Math.min(105, bas * .5), sx = i % 2 ? a + 4 : b - 6.4; o += R(sx, hz - 12, 2.4, Math.min(34, bas * .24), '#100e0e'); }
      else { const an = bas > 165 ? 72 : 0; o += P([[a + t, an ? an + t : 7 + t], [b - t, an ? an + t : 7 + t], [b - t, top(b - t) - t], [a + t, top(a + t) - t]], '#000', `fill-opacity="${legno === 'laccato' ? .16 : .42}"`) + P([[a + t, top(a + t) - t], [b - t, top(b - t) - t], [b - t, top(b - t) - t - 5], [a + t, top(a + t) - t - 5]], '#000', 'fill-opacity=".22"');
        if (an) o += P([[a + .35, 7.35], [b - .35, 7.35], [b - .35, an], [a + .35, an]], 'none', 'stroke="#100e0e" stroke-opacity=".5" stroke-width="1.3"') + R(a + m / 2 - 8, an - 8, 16, 2, '#100e0e');
        let z = an || 7, k = 0; while (z < Math.max(ta, tb) - 12) { const alto = 37, cima = (x: number) => Math.min(z + alto, top(x) - t); let x = a + t + 1.5 + caso(Q * 3 + k) * 8, c = 0; const fine = b - t - 2 - caso(Q * 5 + k) * m * .45;
          while (x < fine && c < 26) { const g = 2.2 + caso(Q * 31 + k * 17 + c) * 3.2, h = 17 + caso(Q * 13 + k * 7 + c * 3) * 12; if (z + t + h < Math.min(cima(x), cima(x + g)) - 1) o += R(x, z + t, g - .35, h, B[Math.floor(caso(Q * 19 + k * 5 + c) * 7)]); x += g; c++; }
          z += alto; k++; const xa = a + t, xb = b - t, su = (x: number) => top(x) - t; if (z + t < Math.max(su(xa), su(xb)) - 3) { let p = xa, d = xb; if (su(xa) < z + t) p = (z + 2 * t - l) * w / (r - l); if (su(xb) < z + t) d = (z + 2 * t - l) * w / (r - l); if (d - p > 3) o += R(p, z, d - p, t, L(i + 1)) + R(p, z - 2.4, d - p, 2.4, '#000', 'fill-opacity=".3"'); } } } }
    o += R(0, 0, w, 7, '#100e0e'); const T = (x: number, y: number, a: string, v: number) => `<text x="${x}" y="${y}" text-anchor="${a}">${Math.round(v)} cm</text>`;
    o += T(X(0) - 19, Y(l) - 31, 'start', l) + T(X(w) + 19, Y(r) - 31, 'end', r) + T(X(w / 2), fl + 25, 'middle', w); D.innerHTML = o;
    for (const g of MA) { const k = g.dataset.m as keyof Stato, [x, y] = k === 'l' ? [X(0), Y(l)] : k === 'r' ? [X(w), Y(r)] : [X(w), Y(r / 2 - 4)]; g.setAttribute('transform', `translate(${x} ${y})`); g.setAttribute('aria-valuemin', String(LIM[k][0])); g.setAttribute('aria-valuemax', String(LIM[k][1])); g.setAttribute('aria-valuenow', String(Math.round(s[k]))); g.setAttribute('aria-valuetext', `${Math.round(s[k])} centimetri`); }
    pannello();
  }
  // Pannello del telefono: una misura alla volta, scelta con la scheda e regolata con il cursore.
  const pannello = () => { for (const b of SC) { const k = b.dataset.s as keyof Stato; b.setAttribute('aria-pressed', String(k === scelta)); b.querySelector('b')!.textContent = `${Math.round(s[k])} cm`; } const [a, z] = LIM[scelta]; cur.min = String(a); cur.max = String(z); cur.value = String(Math.round(s[scelta])); cur.setAttribute('aria-label', `${NOMI[scelta]} in centimetri`); cur.style.setProperty('--k', ((s[scelta] - a) / (z - a)) * 100 + '%'); };
  const dillo = () => el.dispatchEvent(new CustomEvent('parete', { bubbles: true, detail: { ...s } }));
  function misura() { const r = svg.getBoundingClientRect(); W = r.width; H = r.height; if (!W) return; u = Math.min((W - 44) / LIM.w[1], (H - (tel.matches ? 30 : 98)) / LIM.l[1]); x0 = Math.max(22, (W - LIM.w[1] * u) / 2); fl = H - (tel.matches ? 5 : 36); trame(); disegna(); }
  let giro: gsap.core.Tween | gsap.core.Timeline | null = null; const metti = (k: keyof Stato, v: number) => { s[k] = Math.round(gsap.utils.clamp(...LIM[k], v)); disegna(); dillo(); };
  for (const g of MA) { const k = g.dataset.m as keyof Stato; let da: [number, number] | null = null;
    g.addEventListener('pointerdown', (e) => { giro?.kill(); scelta = k; da = [k === 'w' ? e.clientX : e.clientY, s[k]]; g.setPointerCapture(e.pointerId); e.preventDefault(); g.focus({ preventScroll: true }); }); g.addEventListener('pointermove', (e) => { if (da) metti(k, da[1] + (k === 'w' ? e.clientX - da[0] : da[0] - e.clientY) / u); }); for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { da = null; });
    g.addEventListener('keydown', (e) => { const d = ({ ArrowUp: 10, ArrowRight: 10, ArrowDown: -10, ArrowLeft: -10 } as Record<string, number>)[e.key]; if (d) { e.preventDefault(); giro?.kill(); metti(k, s[k] + d); } }); }
  for (const b of SC) b.addEventListener('click', () => { giro?.kill(); scelta = b.dataset.s as keyof Stato; pannello(); });
  cur.addEventListener('input', () => { giro?.kill(); metti(scelta, Number(cur.value)); });
  el.addEventListener('scelta', (e) => { const d = (e as CustomEvent<{ tipo?: string; legno?: string }>).detail; tipo = d.tipo ?? tipo; if (d.legno && d.legno !== legno) { legno = d.legno; trame(); } disegna(); });
  new ResizeObserver(misura).observe(svg); misura(); dillo();
  if (!fermo) { const fin = { ...s }; Object.assign(s, { w: 260, l: 120, r: 120 }); disegna(); giro = gsap.timeline({ defaults: { duration: 1.1, ease: 'power3.inOut', onUpdate: disegna }, onComplete: dillo }).to(s, { w: fin.w, l: 270, r: 270 }, .1).to(s, { r: fin.r, duration: .9 }, '>-.15'); }
}
