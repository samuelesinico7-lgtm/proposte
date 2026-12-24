// Dal casello alla Fiera: la linea si traccia con lo scroll e i nomi compaiono quando la linea arriva.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const l = el.querySelector<SVGPathElement>('[data-via]')!, n = l.getTotalLength(), tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 22%', scrub: .5 } });
  tl.fromTo(l, { strokeDasharray: n, strokeDashoffset: n }, { strokeDashoffset: 0, duration: 1 }, 0); gsap.utils.toArray<SVGElement>('[data-luogo]', el).forEach((g, k) => tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: .12 }, [0, .42, .84][k]));
}
