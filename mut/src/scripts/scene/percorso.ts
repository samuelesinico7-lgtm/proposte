// Il tubo si riempie seguendo lo scorrimento; quando l'acqua arriva a un nodo si apre il ramo e compare il prodotto.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(el.querySelector('.tubo b'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el.querySelector('.tb'), start: 'top 62%', end: 'bottom 62%', scrub: .4 } });
  el.querySelectorAll('li').forEach((l) => gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: l, start: 'top 62%', toggleActions: 'play none none reverse' } })
    .fromTo(l.querySelector('.ramo b'), { scaleX: 0 }, { scaleX: 1, duration: .45, ease: 'power2.inOut' })
    .fromTo(l.querySelector('img'), { scale: .82, opacity: .18 }, { scale: 1, opacity: 1, duration: .9 }, '-=.1')
    .fromTo(l.querySelector('.tx')!.children, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07 }, '<.08'));
}
