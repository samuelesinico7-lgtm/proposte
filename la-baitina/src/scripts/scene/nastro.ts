// Striscia di fotografie: scorrimento nativo, trascinabile col mouse, con una spinta leggera data dalla pagina.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  let x = 0, s = 0, giu = false, mosso = false; el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; giu = true; mosso = true; x = e.clientX; s = el.scrollLeft; el.classList.add('presa'); e.preventDefault(); }); addEventListener('pointermove', (e) => { if (giu) el.scrollLeft = s - (e.clientX - x); }); addEventListener('pointerup', () => { giu = false; el.classList.remove('presa'); }); el.addEventListener('wheel', () => (mosso = true), { passive: true }); el.addEventListener('touchstart', () => (mosso = true), { passive: true });
  if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return; const o = { p: 0 }; el.style.scrollSnapType = 'none'; gsap.to(o, { p: 1, ease: 'none', onUpdate: () => { if (!mosso) el.scrollLeft = o.p * Math.min(el.scrollWidth - el.clientWidth, innerWidth * .8); }, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 15%', scrub: .6 } });
}
