// Lo stesso pezzo passa da punti a triangoli a solido seguendo lo scorrimento; alla fine ci si entra dentro.
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(`[data-${s}]`)!, pez = el.querySelector<HTMLElement>('.pez')!, fasi = [...q('fasi').children], frase = SplitText.create(q('frase'), { type: 'words', aria: 'none' }), st = { p: 0, z: 0 }, manda = () => pez.dispatchEvent(new CustomEvent('scena', { detail: st }));
  let mosso = false; const invito = gsap.to(st, { p: .32, duration: 3, ease: 'power1.inOut', paused: true, onUpdate: manda }); pez.addEventListener('pronta', () => { manda(); if (!mosso) invito.play(); }, { once: true });
  gsap.set(frase.words, { opacity: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: (s) => { if (s.progress > .012 && !mosso) { mosso = true; invito.progress(1).kill(); } } } });
  tl.to(q('testo'), { yPercent: -12, opacity: 0, duration: .12 }, .03).set(q('testo').querySelector('.azioni'), { visibility: 'hidden' }, .15)
    .fromTo(st, { p: .32 }, { p: 1, duration: .2, immediateRender: false, onUpdate: manda }, .13).to(st, { p: 2, duration: .16, onUpdate: manda }, .4).to(st, { z: 1, duration: .22, ease: 'power2.in', onUpdate: manda }, .6)
    .fromTo(q('macro'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .08 }, .72).to(frase.words, { opacity: 1, duration: .04, stagger: .13 / frase.words.length }, .79).to({}, { duration: .03 }, .97);
  // Didascalie: una alla volta, nello stesso punto.
  [[.13, .23], [.27, .38], [.47, .6]].forEach(([a, b], i) => tl.fromTo(fasi[i], { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: .035 }, a).to(fasi[i], { autoAlpha: 0, y: -36, duration: .03 }, b));
}
