// La recinzione sale da terra una campata alla volta, poi si entra nella maglia.
import gsap from 'gsap';
import { palco } from '../palco';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return; const c = [...el.querySelectorAll<HTMLElement>('[data-campata]')].reverse(), giu = (_: number, x: HTMLElement) => +x.dataset.giu!, meta = (i: number, x: HTMLElement) => +x.dataset.giu! * Math.min(.86, .18 + i * .24);
  gsap.set(c, { yPercent: giu });
  const invito = gsap.timeline({ delay: .7 }).to(c, { yPercent: meta, duration: 1.8, ease: 'power3.out', stagger: .16 });
  palco(el, (tl) => { tl.fromTo(c, { yPercent: meta }, { yPercent: 0, duration: .17, ease: 'power2.out', stagger: .05, immediateRender: false }, .03); }, { a: .38, scala: 7, origine: '62% 60%' }, invito);
}
