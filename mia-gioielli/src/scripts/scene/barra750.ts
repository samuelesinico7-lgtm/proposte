// La barra dell'oro si riempie fino a 750 parti su mille.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.fromTo(el.querySelectorAll('i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', stagger: .55, scrollTrigger: { trigger: el, start: 'top 86%', end: 'top 34%', scrub: .5 } });
}
