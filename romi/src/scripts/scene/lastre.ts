import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.querySelectorAll<HTMLElement>('li').forEach((l) => { gsap.fromTo(l.querySelector('.q'), { clipPath: 'inset(0 88% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: l, start: 'top 92%', end: 'top 45%', scrub: .5 } }); });
}
