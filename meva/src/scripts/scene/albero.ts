// Una sola linea del tempo legata allo scorrimento: foto, testi e disegno avanzano insieme.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.querySelector('[data-torn]')!.setAttribute('width', '1000'); el.querySelector('[data-barra]')!.setAttribute('width', '0'); return; }
  const L = [...el.querySelectorAll<HTMLElement>('li')], q = (s: string) => el.querySelector(s)!;
  gsap.set(el.querySelectorAll('[data-f]'), { autoAlpha: 0 }); gsap.set(q('[data-utensile]'), { x: 20 });
  const t = gsap.timeline({ defaults: { ease: 'none', duration: .3 }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 } });
  t.to(q('[data-utensile]'), { x: 980, duration: .8 }, .05).to(q('[data-torn]'), { attr: { width: 980 }, duration: .8 }, .05).to(q('[data-barra]'), { attr: { x: 980, width: 20 }, duration: .8 }, .05).to(q('[data-utensile]'), { autoAlpha: 0, duration: .06 }, .85);
  L.forEach((l, i) => {
    if (i) {
      t.set(l, { autoAlpha: 1 }, i - .2).fromTo(l.querySelector('.fo'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .36, ease: 'power2.inOut' }, i - .2).fromTo(l.querySelector('.fo img'), { scale: 1.22 }, { scale: 1, duration: .7, ease: 'power2.out' }, i - .2).fromTo(l.querySelector('.te'), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .16 }, i - .06);
      const g = el.querySelector(`[data-f="${i}"]`);
      if (g) i === 4 ? t.fromTo(g, { autoAlpha: 1, x: -700 }, { x: 0, duration: .5, ease: 'power2.out' }, i) : t.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: .22 }, i + .1);
      if (i === 3) t.to(el.querySelector('[data-f="2"]'), { autoAlpha: 0, duration: .15 }, i);
      if (i === 4) t.to(el.querySelector('[data-f="1"]'), { opacity: 1, duration: .01 }, i);
    }
    if (i < L.length - 1) t.to(l.querySelector('.te'), { autoAlpha: 0, y: -40, duration: .1 }, i + .82);
  });
  t.to({}, { duration: .35 });
}
