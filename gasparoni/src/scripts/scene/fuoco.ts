import gsap from 'gsap';
// Scorrendo, il ferro perde il rosso: la copia fredda appare sopra quella calda.
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; gsap.fromTo(el.querySelector('.fr'), { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'center 45%', end: 'bottom 5%', scrub: .3 } }); }
