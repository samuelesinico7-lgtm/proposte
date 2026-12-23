// Ogni richiesta si accende quando arriva a metà schermo.
import gsap from 'gsap';
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; [...el.children].forEach((l) => gsap.fromTo(l, { opacity: .16, x: -30 }, { opacity: 1, x: 0, ease: 'none', scrollTrigger: { trigger: l, start: 'top 82%', end: 'top 52%', scrub: .4 } })); }
