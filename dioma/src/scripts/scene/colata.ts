// La plastica scende nel canale, entra nei rami e riempie le fotografie.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.fromTo(el.querySelector('.canale b'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 62%', end: 'bottom 78%', scrub: .4 } });
  for (const li of el.querySelectorAll<HTMLElement>('li')) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 66%', end: 'top 14%', scrub: .5 } });
    tl.fromTo(li.querySelector('.ramo b'), { scaleX: 0 }, { scaleX: 1, duration: .22, ease: 'none' }, .28)
      .fromTo(li.querySelector('.im'), { clipPath: 'circle(0% at 0% 50%)' }, { clipPath: 'circle(125% at 0% 50%)', duration: .62, ease: 'power1.in' }, .42)
      .fromTo(li.querySelector('.im img'), { scale: 1.16 }, { scale: 1, duration: .8, ease: 'none' }, .28);
  }
}
