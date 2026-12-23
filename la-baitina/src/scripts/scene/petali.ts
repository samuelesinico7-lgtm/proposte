// Il fiore del marchio si disegna, poi gira finché il petalo scelto non guarda in alto.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const q = <T extends Element>(s: string) => [...el.querySelectorAll<T>(s)], p = q<SVGPathElement>('[data-petalo]'), u = q<HTMLElement>('[data-uno]'), b = q<HTMLButtonElement>('[data-scegli]'), g = el.querySelector('[data-gira]')!, moto = document.documentElement.classList.contains('mosso'); let ora = 0, giro = 0, mano = false, dentro = false, t = 0;
  const vai = (i: number) => { const d = ((i - ora + 12) % 8) - 4; ora = i; giro -= d * 45; p.forEach((x, k) => x.classList.toggle('ora', k === i)); b.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); u.forEach((x, k) => (x.hidden = k !== i)); if (!moto) { gsap.set(g, { rotation: giro, svgOrigin: '0 0' }); return; }
    gsap.to(g, { rotation: giro, svgOrigin: '0 0', duration: 1.1, ease: 'back.out(1.35)', overwrite: true }); gsap.fromTo(u[i].querySelector('path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }); gsap.fromTo(u[i].querySelector('p'), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'back.out(1.6)' }); };
  const tocca = (i: number) => { mano = true; clearInterval(t); vai(i); }; p.forEach((x, i) => x.addEventListener('click', () => tocca(i))); b.forEach((x, i) => x.addEventListener('click', () => tocca(i)));
  if (!moto) { p.forEach((x) => x.classList.add('pieno')); vai(0); return; }
  const L = p[0].getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); gsap.set('.cuore', { scale: 0, transformOrigin: '50% 50%' });
  ScrollTrigger.create({ trigger: el, start: 'top 62%', once: true, onEnter: () => { gsap.to(p, { strokeDashoffset: 0, duration: 1.1, stagger: .09, ease: 'power2.inOut' }); gsap.to('.cuore', { scale: 1, duration: .8, delay: .7, ease: 'back.out(2.4)' }); p.forEach((x, i) => setTimeout(() => x.classList.add('pieno'), 1000 + i * 90)); setTimeout(() => { if (!mano) vai(0); }, 1900); } });
  ScrollTrigger.create({ trigger: el, start: 'top 45%', end: 'bottom 40%', onToggle: (s) => { dentro = s.isActive; clearInterval(t); if (dentro && !mano) t = window.setInterval(() => !document.hidden && vai((ora + 1) % 8), 2900); } });
}
