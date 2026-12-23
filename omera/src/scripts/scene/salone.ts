// Con il mouse la sala scorre di lato mentre la pagina scende. Sul telefono si trascina con il dito.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  if (!matchMedia('(hover: hover) and (min-width: 861px) and (prefers-reduced-motion: no-preference)').matches) return;
  const b = el.querySelector<HTMLElement>('[data-binario]')!, v = el.querySelector<HTMLElement>('.vista')!; v.tabIndex = -1;
  const corsa = () => Math.max(0, b.offsetWidth - innerWidth), alto = () => el.style.setProperty('--alto', `${corsa() * 1.05 + innerHeight}px`); alto(); addEventListener('resize', alto);
  const S = gsap.fromTo(b, { x: 0 }, { x: () => -corsa(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true, onRefreshInit: alto } }).scrollTrigger!;
  const img = el.querySelector('img')!; if (!img.complete) img.addEventListener('load', () => { alto(); ScrollTrigger.refresh(); }); else ScrollTrigger.refresh();
  el.querySelectorAll<HTMLElement>('.tar').forEach((t) => t.addEventListener('focus', () => { v.scrollLeft = 0; scrollTo({ top: S.start + Math.min(corsa(), t.offsetLeft) * 1.05 }); }));
}
