// Gli anni scorrono di lato con la pagina; al tocco si trascinano con il dito.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const s = el.querySelector<HTMLElement>('.sta')!, f = el.querySelector<HTMLElement>('[data-fila]')!, t = el.querySelector('[data-t]')!;
  if (matchMedia('(min-width: 861px) and (hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const d = () => f.scrollWidth - innerWidth, tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${d() * .85}`, pin: s, scrub: .5, invalidateOnRefresh: true } }); tl.to(f, { x: () => -d() }, 0).fromTo(t, { xPercent: -92 }, { xPercent: 0 }, 0); return; }
  s.tabIndex = 0; s.setAttribute('role', 'region'); s.setAttribute('aria-label', 'La storia, scorre di lato'); s.style.overflowX = 'auto'; const m = () => gsap.set(t, { xPercent: -92 + 92 * (s.scrollLeft / Math.max(1, s.scrollWidth - s.clientWidth)) }); s.addEventListener('scroll', m, { passive: true }); m();
}
