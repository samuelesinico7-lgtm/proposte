// Prima e dopo il restauro: un cursore vero, usabile anche da tastiera.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const r = el.querySelector<HTMLInputElement>('input')!, metti = () => el.style.setProperty('--x', r.value + '%'); r.addEventListener('input', metti); metti(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const o = { v: 92 }; r.value = '92'; metti(); let toccato = false; r.addEventListener('pointerdown', () => (toccato = true), { once: true }); r.addEventListener('keydown', () => (toccato = true), { once: true });
  gsap.to(o, { v: 34, duration: 2.2, ease: 'power3.inOut', onUpdate: () => { if (!toccato) { r.value = String(o.v); metti(); } }, scrollTrigger: { trigger: el, start: 'top 62%', once: true } });
}
