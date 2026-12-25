import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// Lo strato cresce da 2 a 7 micron e il capello sta sempre appoggiato sopra.
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const G = el.querySelectorAll('[data-su]'), q = el.querySelector('[data-q]')!, n = el.querySelector('[data-n]')!, s = { m: 2 };
  const metti = () => { const y = 470 - s.m * 10; G.forEach((g) => g.setAttribute('transform', `translate(0 ${70 - s.m * 10})`)); q.setAttribute('d', `M330 ${y}V470M318 ${y}h24M318 470h24`); n.setAttribute('y', String(482 - s.m * 5)); n.textContent = `${Math.round(s.m)} micron`; };
  metti(); gsap.to(s, { m: 7, ease: 'none', onUpdate: metti, scrollTrigger: { trigger: el.querySelector('svg'), start: 'top 70%', end: 'bottom 95%', scrub: .5 } });
}
