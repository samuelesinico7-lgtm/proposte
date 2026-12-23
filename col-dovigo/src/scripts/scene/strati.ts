// Le radici scendono negli strati insieme alla pagina.
import gsap from 'gsap';
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.fromTo(el.querySelector('svg'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 80%', scrub: .5 } }); }
