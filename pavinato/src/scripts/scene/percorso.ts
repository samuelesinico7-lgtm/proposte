// Il metallo scende nel canale e la foto cambia quando arriva al reparto.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const F = [...el.querySelectorAll<HTMLElement>('[data-foto]')]; [...el.querySelectorAll<HTMLElement>('[data-tappa]')].forEach((t, i) => ScrollTrigger.create({ trigger: t, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => { if (s.isActive) F.forEach((f, k) => { f.classList.toggle('su', k <= i); }); } }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(el.querySelector('[data-tubo]'), { yPercent: -100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el.querySelector('ol'), start: 'top 60%', end: 'bottom 60%', scrub: .4 } });
}
