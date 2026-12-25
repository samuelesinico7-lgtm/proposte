import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.from(el.querySelectorAll('[data-f]'), { scale: 0, duration: .8, ease: 'back.out(1.5)', stagger: .045, scrollTrigger: { trigger: el.querySelector('ul'), start: 'top 82%', once: true } });
}
