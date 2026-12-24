// Struttura comune delle aperture: palco fissato allo schermo, testo che sfuma, ingresso nel particolare, frase che si accende.
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export type Q = <T extends HTMLElement>(s: string) => T;
export function palco(el: HTMLElement, mossa: (tl: gsap.core.Timeline, q: Q) => void, zoom: { a: number; scala: number; origine: string }, invito?: gsap.core.Timeline) {
  const q: Q = (s) => el.querySelector(`[data-${s}]`)!, frase = SplitText.create(q('frase'), { type: 'words', aria: 'none' }), { a, scala, origine } = zoom;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: (s) => { if (s.progress > .012 && invito?.isActive()) invito.progress(1); } } });
  tl.to(q('testo'), { yPercent: -12, opacity: 0, duration: .13 }, .03).set(q('testo').querySelector('.azioni'), { visibility: 'hidden' }, .16).to(q('nebbia'), { autoAlpha: 0, duration: .18 }, .04);
  mossa(tl, q);
  tl.to(q('quadro'), { scale: scala, transformOrigin: origine, duration: .3, ease: 'power2.in' }, a)
    .fromTo(q('macro'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .13 }, a + .15).fromTo(q('macro').firstElementChild, { scale: 1.3 }, { scale: 1, duration: .4, ease: 'power1.out' }, a + .15)
    .fromTo(frase.words, { opacity: 0 }, { opacity: 1, duration: .04, stagger: .22 / frase.words.length }, a + .24).to({}, { duration: .03 }, .97);
  return tl;
}
