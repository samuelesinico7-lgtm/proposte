import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// Appeso al bordo alto della sezione: dondola appena e il taglio in cima resta nascosto.
export default function (el: HTMLElement) {
  gsap.set(el.firstElementChild, { transformOrigin: '50% 0%', yPercent: -5 }); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(el.firstElementChild, { rotate: -5 }, { rotate: 5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: .9 } });
}
