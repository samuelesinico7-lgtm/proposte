// Gli anni scorrono in grande dietro al racconto; le cifre si allargano e si stringono come lamiera.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  if (!matchMedia('(hover: hover) and (min-width: 861px) and (prefers-reduced-motion: no-preference)').matches) return;
  const L = [...el.querySelectorAll<HTMLElement>('li')], a = el.querySelector<HTMLElement>('[data-anno]')!, A = L.map((l) => +l.dataset.a!); let q = -1, n = { v: A[0] };
  const vai = (k: number) => { if (k === q) return; q = k; L.forEach((l, i) => l.classList.toggle('su', i === k)); gsap.to(n, { v: A[k], duration: .7, ease: 'power3.out', overwrite: true, onUpdate: () => { a.textContent = String(Math.round(n.v)); } }); gsap.fromTo(a, { fontStretch: '62%' }, { fontStretch: '128%', duration: .8, ease: 'power3.out', overwrite: 'auto' }); }; vai(0);
  ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => vai(Math.min(L.length - 1, Math.floor(s.progress * L.length))) });
}
