// Le cinture entrano dai due lati, scorrono con la pagina, poi si aprono e la nera copre tutto.
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const A = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)], str = A('[data-str]'), righe = A('[data-riga]'), f = el.querySelector<HTMLElement>('[data-frase]')!, buio = el.querySelector('[data-buio]'), mia = str[3];
  str.forEach((s, i) => gsap.fromTo(s, { xPercent: i % 2 ? 104 : -104 }, { xPercent: 0, duration: 1.25, delay: .15 + i * .07, ease: 'power4.out' }));
  const parole = SplitText.create(f, { type: 'words', aria: 'none' }).words;
  gsap.set(f, { visibility: 'visible' }); gsap.set(parole, { opacity: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 } });
  tl.fromTo(righe, { x: 0 }, { x: (i) => (i % 2 ? -1 : 1) * innerWidth * .1, duration: .6 }, 0)
    .to('.ap [data-testo]', { yPercent: -28, autoAlpha: 0, duration: .16 }, .12)
    .to('.ap .fascio', { rotation: 3.2, yPercent: -28, scale: 1.18, duration: .4, ease: 'power1.inOut' }, .08)
    .to(str.slice(0, 3), { y: () => -innerHeight * 1.15, duration: .28, stagger: { each: .025, from: 'start' }, ease: 'power2.in' }, .3)
    .to(str.slice(4), { y: () => innerHeight * 1.15, duration: .28, stagger: { each: .025, from: 'end' }, ease: 'power2.in' }, .3)
    .to(mia, { scale: () => innerWidth < 860 ? 22 : 17, duration: .28, ease: 'power2.in' }, .38)
    .to(buio, { autoAlpha: 1, duration: .08 }, .55)
    .to(parole, { opacity: 1, duration: .05, stagger: .2 / parole.length }, .64).to({}, { duration: .06 }, .94);
}
