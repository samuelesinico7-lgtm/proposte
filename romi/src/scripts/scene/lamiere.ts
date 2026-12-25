// Ogni lamiera sta sopra la precedente: spostandole si allarga quella di turno, senza ricalcolare la pagina.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const U = el.querySelector('ul')!, L = [...el.querySelectorAll('li')], P = L.map((l) => l.querySelector('p')!), N = L.length, s = { a: 0 }; let oriz = true, tot = 0, largo = 0;
  const mis = () => { oriz = matchMedia('(orientation: landscape)').matches; tot = oriz ? U.clientWidth : U.clientHeight; largo = oriz ? innerWidth * .48 : tot * .46; metti(); };
  const metti = () => { const st = (tot - largo) / (N - 1); let x = 0; L.forEach((l, i) => { const w = Math.max(0, 1 - Math.abs(i - s.a)); l.style.transform = oriz ? `translate3d(${x}px,0,0)` : `translate3d(0,${x}px,0)`; l.style.setProperty('--p', w.toFixed(3)); P[i].style.opacity = String(Math.max(0, w * 2.4 - 1.4)); x += st + (largo - st) * w; }); };
  mis(); ScrollTrigger.addEventListener('refresh', mis);
  // Ogni lamiera resta aperta un momento prima di lasciare il posto.
  const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 }, onUpdate: metti }); for (let i = 1; i < N; i++) t.to(s, { a: i, duration: .55, ease: 'power2.inOut' }, i - .55); t.to({}, { duration: .4 });
}
