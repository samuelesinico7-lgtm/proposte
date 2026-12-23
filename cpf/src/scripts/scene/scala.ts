import gsap from 'gsap';
// Stessa scala per persona e valvola: la flangia nella foto è alta 0,91 volte l'immagine.
export default function (el: HTMLElement) {
  const M: [number, number][] = JSON.parse(el.dataset.misure!), cam = el.querySelector<HTMLElement>('.cam')!, v = el.querySelector<HTMLElement>('.v')!, im = v.querySelector('img')!, r = el.querySelector('input')!, p = el.querySelector('[data-p]')!, m = el.querySelector('[data-m]')!, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = +im.getAttribute('width')! / +im.getAttribute('height')!, F = .91, s = { od: M[+r.value][1] }; let L = 0, max = M[M.length - 1][1];
  function misura() { const W = cam.clientWidth, H = cam.clientHeight, u = Math.min(H * .985 / (Math.max(1750, max / F)), W * .985 / (max / F * R + 760)); cam.style.setProperty('--uomo', `${1750 * u}px`); cam.style.setProperty('--da', `${760 * u}px`); L = max / F * u * R; v.style.width = `${L}px`; posa(); }
  const posa = () => gsap.set(v, { scale: s.od / max });
  const vai = (d = .7) => { const [q, od] = M[+r.value]; p.textContent = `${q}"`; m.textContent = `Flangia larga ${od < 1000 ? `${Math.round(od / 10)} cm` : `${(od / 1000).toFixed(2).replace('.', ',')} m`}`; r.setAttribute('aria-valuetext', `${q} pollici`); gsap.to(s, { od, duration: fermo ? 0 : d, ease: 'power3.out', overwrite: true, onUpdate: posa, onComplete: posa }); };
  r.addEventListener('input', () => vai()); new ResizeObserver(misura).observe(cam); misura(); if (!fermo) { s.od = M[0][1]; posa(); vai(1.6); }
}
