import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.querySelectorAll<HTMLElement>('.r').forEach((r, i) => { gsap.fromTo(r.querySelector('[data-im]'), { x: i % 2 ? -90 : 90, y: 50 }, { x: 0, y: 0, ease: 'power1.out', scrollTrigger: { trigger: r, start: 'top bottom', end: 'top 20%', scrub: .6 } }); });
}
