import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const B = [...el.querySelectorAll<HTMLButtonElement>('[data-k]')], L = [...el.querySelectorAll<HTMLElement>('[data-t]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  B.forEach((b) => b.addEventListener('click', () => { B.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); const k = b.dataset.k!; L.forEach((l) => (l.hidden = !!k && l.dataset.t !== k)); if (!fermo) gsap.fromTo(L.filter((l) => !l.hidden), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .05, ease: 'power2.out', clearProps: 'all' }); ScrollTrigger.refresh(); }));
}
