// La linea del tempo si riempie come un canale di colata; gli anni si accendono quando la plastica li raggiunge.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.fromTo(el.querySelector('b'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 70%', scrub: .4 } });
  for (const li of el.querySelectorAll('li')) gsap.fromTo(li, { opacity: .22, x: -18 }, { opacity: 1, x: 0, ease: 'none', scrollTrigger: { trigger: li, start: 'top 78%', end: 'top 56%', scrub: .4 } });
}
