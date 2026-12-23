import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// Sul computer la fotografia si scopre da sinistra a destra seguendo lo scorrimento: dalla pressa più vecchia alla più nuova.
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(max-width: 900px)').matches) return; const f = el.querySelector('.fil img')!;
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.fil', start: 'top 85%', end: 'top 15%', scrub: .5 } }).fromTo(f, { clipPath: 'polygon(0 0, 38% 0, 17% 100%, 0 100%)' }, { clipPath: 'polygon(0 0, 121% 0, 100% 100%, 0 100%)' });
}
