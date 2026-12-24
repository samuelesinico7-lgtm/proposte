// La linea rossa scende con la pagina; ogni nodo si accende quando la corrente arriva.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const tre = el.querySelector('.tre')!;
  gsap.fromTo(el.querySelector('[data-filo]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tre, start: 'top 62%', end: 'bottom 62%', scrub: .4 } });
  el.querySelectorAll('[data-nodo]').forEach((n) => gsap.fromTo(n, { scale: .45, borderColor: '#b9c0c9' }, { scale: 1, borderColor: '#d0021b', duration: .45, ease: 'back.out(2.4)', scrollTrigger: { trigger: n, start: 'top 62%', toggleActions: 'play none none reverse' } }));
}
