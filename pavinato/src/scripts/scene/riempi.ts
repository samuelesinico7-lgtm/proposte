// Il metallo sale dentro la sezione mentre la si raggiunge.
import gsap from 'gsap';
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.fromTo(el.querySelector('[data-cal]'), { yPercent: 100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 25%', scrub: .5 } }); }
