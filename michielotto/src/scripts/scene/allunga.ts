// Il cilindro cresce da 0,3 a 3 metri; il numero segue la lunghezza vera.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const q = (s: string) => el.querySelector(s)!, v = { l: 300 }, su = () => { const w = v.l * .24; q('[data-corpo]').setAttribute('width', String(w)); q('[data-fine]').setAttribute('cx', String(260 + w)); q('[data-quota]').setAttribute('d', `M260 250H${260 + w}M260 238V280M${260 + w} 238V280`); q('[data-num]').textContent = String(Math.round(v.l / 10) * 10); };
  su(); gsap.to(v, { l: 3000, ease: 'none', onUpdate: su, scrollTrigger: { trigger: q('svg'), start: 'top 80%', end: 'bottom 78%', scrub: .5 } });
}
