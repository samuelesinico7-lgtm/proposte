// Il titolo si allarga come una lamiera sotto la pressa: parte stretto e alto, finisce largo.
import gsap from 'gsap'; import { SplitText } from 'gsap/SplitText';
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.querySelectorAll<HTMLElement>('[data-stira]').forEach((h) => { SplitText.create(h, { type: 'lines', autoSplit: true, onSplit: (s) => gsap.fromTo(s.lines, { fontStretch: '50%', scaleY: 1.25, transformOrigin: '0 100%' }, { fontStretch: '135%', scaleY: 1, ease: 'none', stagger: .12, scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 15%', scrub: .5 } }) }); });
}
