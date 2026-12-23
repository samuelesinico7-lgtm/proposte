import gsap from 'gsap';
// Un tratto dritto e poi un arco, sempre della stessa lunghezza: la cannula si piega ma non si allunga, e resta dove la lasciate.
export default function (el: HTMLElement) {
  const svg = el.querySelector('svg')!, K = Object.fromEntries([...el.querySelectorAll<SVGPathElement>('[data-k]')].map((p) => [p.dataset.k!, p])), punta = el.querySelector('[data-punta]')!, presa = el.querySelector<SVGCircleElement>('[data-presa]')!, cenno = el.querySelector<HTMLElement>('[data-cenno]')!, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s = { th: fermo ? 150 : 0, a: .42, mm: 150, stacco: 0 }; let W = 0, H = 0, u = 1, bx = 0, by = 0, largo = 0; const R = Math.PI / 180, N = 44;
  const arco = (th: number, a: number, L: number, t: number) => { const d = L * a, q = L * t; if (q <= d) return [0, q, 0]; const k = th * R / (L - d), f = k * (q - d); return Math.abs(k) < 1e-6 ? [0, q, 0] : [(1 - Math.cos(f)) / k, d + Math.sin(f) / k, f]; };
  const incl = -8 * R, posa = (x: number, y: number) => [bx + x * Math.cos(incl) + y * Math.sin(incl), by + x * Math.sin(incl) - y * Math.cos(incl)];
  function disegna() {
    const L = s.mm * u, P: number[][] = []; for (let i = 0; i <= N; i++) P.push(arco(s.th, s.a, L, i / N));
    const via = (o: number, fine = 0) => P.slice(0, N + 1 - fine).map(([x, y, f], i) => { const [X, Y] = posa(x + Math.cos(f) * o, y - Math.sin(f) * o); return (i ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1); }).join('');
    K.bordo.setAttribute('d', via(0)); K.corpo.setAttribute('d', via(0)); K.filo.setAttribute('d', via(largo * .13, 1)); K.luce.setAttribute('d', via(-largo * .24)); K.luce2.setAttribute('d', via(largo * .33));
    const [x, y, f] = P[N], [X, Y] = posa(x + Math.sin(f) * s.stacco * largo, y + Math.cos(f) * s.stacco * largo); punta.setAttribute('transform', `translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${((f + incl) / R).toFixed(1)}) scale(${(largo / 19).toFixed(3)})`);
    presa.setAttribute('aria-valuenow', String(Math.round(s.th))); cenno.style.transform = `translate(${Math.max(8, Math.min(W - 165, X - 80)).toFixed(0)}px, ${(Y + largo * 2.3).toFixed(0)}px)`;
  }
  function misura() { const r = svg.getBoundingClientRect(); W = r.width; H = r.height; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); u = Math.min(H * 1.24, W * 1.5) / 150; largo = Math.max(17, 7.4 * u * .95); bx = W * (W > 560 ? .36 : .3); by = H * 1.12;
    for (const [k, w] of [['bordo', 1], ['corpo', .8], ['filo', .11], ['luce', .1], ['luce2', .09]] as [string, number][]) K[k].setAttribute('stroke-width', String(largo * w)); disegna(); }
  function verso(X: number, Y: number) { const dx = X - bx, dy = Y - by, x = dx * Math.cos(incl) + dy * Math.sin(incl), y = dx * Math.sin(incl) - dy * Math.cos(incl), L = s.mm * u; let m = 1e12, T = s.th, A = s.a;
    for (let th = -200; th <= 200; th += 4) for (let a = .3; a <= .74; a += .04) { const [px, py] = arco(th, a, L, 1), d = (px - x) ** 2 + (py - y) ** 2 + ((th - s.th) ** 2 + ((a - s.a) * 120) ** 2) * .02; if (d < m) { m = d; T = th; A = a; } }
    gsap.to(s, { th: T, a: A, duration: fermo ? 0 : .28, ease: 'power3.out', overwrite: 'auto', onUpdate: disegna, onComplete: disegna }); }
  let tira = false; const pt = (e: PointerEvent) => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  presa.addEventListener('pointerdown', (e) => { tira = true; presa.setPointerCapture(e.pointerId); el.classList.add('fatto'); e.preventDefault(); }); presa.addEventListener('pointermove', (e) => tira && verso(...pt(e))); for (const n of ['pointerup', 'pointercancel']) presa.addEventListener(n, () => { tira = false; });
  presa.addEventListener('keydown', (e) => { const d = ({ ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15 } as Record<string, number>)[e.key]; if (!d) return; e.preventDefault(); el.classList.add('fatto'); gsap.to(s, { th: gsap.utils.clamp(-200, 200, s.th + d), duration: fermo ? 0 : .25, overwrite: 'auto', onUpdate: disegna, onComplete: disegna }); });
  // Il configuratore cambia lunghezza e punta con questo evento.
  el.addEventListener('cannula', (e) => gsap.to(s, { ...(e as CustomEvent<Partial<typeof s>>).detail, duration: fermo ? 0 : .6, onUpdate: disegna, onComplete: disegna }));
  new ResizeObserver(misura).observe(svg); misura(); if (!fermo) gsap.to(s, { th: 150, duration: 1.5, ease: 'power3.inOut', delay: .15, onUpdate: disegna });
}
