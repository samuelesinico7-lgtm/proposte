// Macchina e mano: la seconda immagine copre la prima da destra mentre si scorre.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = (s: string) => el.querySelector<HTMLElement>(s)!, tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 } });
  tl.fromTo(q('[data-uno] img'), { scale: 1.12 }, { scale: 1, duration: 1 }, 0).to(q('[data-t1]'), { autoAlpha: 0, y: -30, duration: .12 }, .26).fromTo(q('[data-due]'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .4, ease: 'power1.inOut' }, .28).fromTo(q('[data-due] img'), { scale: 1.2 }, { scale: 1, duration: .72 }, .28).fromTo(q('[data-t2]'), { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: .12 }, .62).to({}, { duration: .12 }, .9);
}
