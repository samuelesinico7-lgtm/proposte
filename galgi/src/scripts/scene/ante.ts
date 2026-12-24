// Un'anta aperta alla volta, con mouse, tocco o tastiera.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const V = [...el.querySelectorAll<HTMLElement>('[data-vano]')], apri = (v: HTMLElement) => { V.forEach((x) => { x.classList.toggle('on', x === v); x.querySelector('button')!.setAttribute('aria-expanded', String(x === v)); }); setTimeout(() => ScrollTrigger.refresh(), 1000); }, largo = matchMedia('(hover: hover) and (min-width: 961px)'); let t = 0;
  for (const v of V) { const b = v.querySelector('button')!; b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && largo.matches) { clearTimeout(t); t = window.setTimeout(() => apri(v), 170); } }); b.addEventListener('pointerleave', () => clearTimeout(t)); b.addEventListener('click', (e) => { apri(v); if (e.detail === 0) setTimeout(() => v.querySelector<HTMLElement>('.int a')?.focus({ preventScroll: true }), 60); }); }
  if (document.documentElement.classList.contains('mosso')) gsap.from(V, { yPercent: 14, autoAlpha: 0, stagger: .08, clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
}
