// Le campane oscillano come pendoli finché si vedono, e lo scroll le spinge. L'orologio segna l'ora vera.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = [...el.querySelectorAll<HTMLElement>('.camp')].map((e, i) => ({ e, cp: e.querySelector<HTMLElement>('.cp')!, bt: e.querySelector<HTMLElement>('.bt')!, a: 0, v: 0, b: 0, vb: 0, k: i === 1 ? 7 : 13, largo: i === 1 ? .36 : .27 }));
  let vivo = false, vista = false, t0 = 0, sy = scrollY;
  const passo = (t: number) => {
    if (!vista) { vivo = false; return; } const dt = Math.min(.033, (t - t0) / 1000 || .016); t0 = t;
    for (const c of B) {
      // Il motore dà solo la spinta che manca per tenere l'ampiezza.
      if (c.v && c.v * c.v / 2 + c.k * (1 - Math.cos(c.a)) < c.k * (1 - Math.cos(c.largo))) c.v += Math.sign(c.v) * dt * .55;
      c.v += (-c.k * Math.sin(c.a) - .28 * c.v) * dt; c.a += c.v * dt; c.a = Math.max(-.72, Math.min(.72, c.a));
      // Il battaglio insegue la campana e colpisce il bordo quando lei inverte la corsa.
      c.vb += (-c.k * 1.7 * Math.sin(c.b) - 9 * (c.b - c.a * .55) * .6 - 1.1 * c.vb) * dt; c.b += c.vb * dt; const g = c.b - c.a; if (Math.abs(g) > .26) { c.b = c.a + Math.sign(g) * .26; c.vb = c.v * .6; }
      c.cp.style.transform = `rotate(${c.a}rad)`; c.bt.style.transform = `rotate(${c.b}rad)`;
    }
    requestAnimationFrame(passo);
  };
  const vai = () => { if (!vivo && vista) { vivo = true; t0 = performance.now(); requestAnimationFrame(passo); } };
  if (!fermo) {
    [1, 0, 2].forEach((i, k) => setTimeout(() => { B[i].v += i === 1 ? 1.05 : .8; vai(); }, 700 + k * 260));
    new IntersectionObserver((e) => { vista = e[0].isIntersecting; if (vista) { sy = scrollY; addEventListener('scroll', scorre, { passive: true }); vai(); } else removeEventListener('scroll', scorre); }).observe(el.querySelector('.cima')!);
  }
  function scorre() { const d = scrollY - sy; sy = scrollY; const s = Math.max(-40, Math.min(40, d)); B.forEach((c, i) => { if (Math.abs(c.a) < .3) c.v += s * .0032 * (i === 1 ? 1 : i ? -1.2 : 1.2); }); vai(); }
  const h = el.querySelector<SVGGElement>('[data-lan=h]')!, m = el.querySelector<SVGGElement>('[data-lan=m]')!, ora = el.querySelector<HTMLElement>('[data-ora]')!; const o = { m: 0 };
  const segna = () => { h.setAttribute('transform', `rotate(${o.m / 2})`); m.setAttribute('transform', `rotate(${o.m * 6})`); }, adesso = () => { const d = new Date(); ora.textContent = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
  o.m = fermo ? adesso() : 0; adesso(); segna(); let giunto = fermo;
  if (!fermo) new IntersectionObserver((e, x) => { if (e[0].isIntersecting) { x.disconnect(); const q = adesso(); o.m = q - 200; gsap.to(o, { m: q, duration: 2.6, ease: 'power3.inOut', onUpdate: segna, onComplete: () => { giunto = true; } }); } }, { threshold: .5 }).observe(h.ownerSVGElement!);
  setInterval(() => { const q = adesso(); if (giunto) { o.m = q; segna(); } }, 1000);
}
