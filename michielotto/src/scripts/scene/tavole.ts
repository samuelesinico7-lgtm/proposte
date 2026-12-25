// Ogni tavola si traccia con lo scorrimento: prima il pezzo, poi le quote.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  el.querySelectorAll<HTMLElement>('li').forEach((l) => {
    const P = [...l.querySelectorAll<SVGPathElement>('.pz path')], Q = [...l.querySelectorAll<SVGPathElement>('.qu path')]; [...P, ...Q].forEach((p) => { const n = p.getTotalLength() + 1; gsap.set(p, { strokeDasharray: n, strokeDashoffset: n }); });
    // Il li è appiccicato: si misura il suo posto naturale con un segnaposto.
    const s = document.createElement('i'); s.style.cssText = 'position:absolute;height:1px;width:1px'; l.before(s);
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: s, start: 'top 82%', end: 'top 6%', scrub: .5 } }).from(l.querySelectorAll('.as path'), { opacity: 0, duration: .25 }).to(P, { strokeDashoffset: 0, duration: .8, stagger: { amount: .35 } }, .05).to(Q, { strokeDashoffset: 0, duration: .3, stagger: .08 }, .85).from(l.querySelectorAll('text'), { opacity: 0, duration: .15 }, 1.15);
  });
}
