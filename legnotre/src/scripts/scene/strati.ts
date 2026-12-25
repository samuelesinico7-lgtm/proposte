import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const [c, b, a] = el.querySelectorAll('.pn img'), L = el.querySelectorAll('li');
  gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1 }, scrollTrigger: { trigger: el, start: 'top 35%', end: 'bottom bottom', scrub: .5 } })
    .fromTo(a, { yPercent: 0 }, { yPercent: -23 }, .25).fromTo(c, { yPercent: 0 }, { yPercent: 23 }, .25).from(L, { opacity: .25, stagger: .35, duration: .4 }, .3).to([a, c], { yPercent: 0 }, 2.1).to(b, { duration: .3 }, 3.1);
}
