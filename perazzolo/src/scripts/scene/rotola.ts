// Le ruote rotolano senza strisciare: l'angolo è lo spazio percorso diviso il raggio.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const L = [...el.querySelectorAll<HTMLElement>('li')].filter((l) => l.offsetParent), tel = innerWidth <= 760;
  L.forEach((l, i) => {
    const w = l.querySelector('svg')!, r = w.getBoundingClientRect().width / 2, s = tel ? innerWidth * .9 : innerWidth * (1.02 - i * .02) + r * 2, t = tel ? { trigger: l, start: 'top 96%', end: 'top 52%', scrub: .5 } : { trigger: el.querySelector('.pista'), start: 'top 92%', end: 'center 52%', scrub: .5 };
    gsap.timeline({ scrollTrigger: t }).fromTo(w, { x: -s - (tel ? 0 : i * 60), rotation: -((s + (tel ? 0 : i * 60)) / r) * 57.2958 }, { x: 0, rotation: 0, ease: 'power1.out', duration: 1 }).fromTo(l.querySelector('p'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .18 }, .84);
  });
}
