// La fotografia si allarga fino ai bordi dello schermo mentre si scorre.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return; const f = el.querySelector<HTMLElement>('[data-foto]')!;
  gsap.fromTo(f, { clipPath: 'inset(9% 16% 9% 16% round 1.2rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 5%', scrub: true } }); gsap.fromTo(f.firstElementChild, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
}
