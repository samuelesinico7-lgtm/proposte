// Il foglio esce dalla macchina, viene verso chi guarda e diventa la pagina successiva.
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(`[data-${s}]`)!, quadro = q('quadro'), foglio = q('foglio'), velo = foglio.querySelector<HTMLElement>('p')!, frase = SplitText.create(velo, { type: 'words', aria: 'none' });
  // Posizione dell'uscita carta nell'immagine, misurata sulla scena 3D (frazioni di larghezza e altezza).
  const B = { x: .4785, y: .391, l: .338, h: .052 }, W = () => foglio.offsetWidth, H = () => foglio.offsetHeight, x = () => quadro.offsetLeft + quadro.offsetWidth * B.x - W() / 2, y = () => quadro.offsetTop + quadro.offsetHeight * B.y, sx = () => (quadro.offsetWidth * B.l) / W(), sy = (k = 1) => (quadro.offsetHeight * B.h * k) / H();
  gsap.set(foglio, { transformOrigin: '50% 0%', x, y, scaleX: sx, scaleY: 0, autoAlpha: 1 }); foglio.style.setProperty('--velo', '0'); gsap.set(frase.words, { opacity: 0 });
  const invito = gsap.timeline({ delay: .8 }).to(foglio, { scaleY: () => sy(), duration: 1.5, ease: 'steps(9)' });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true, onUpdate: (s) => { if (s.progress > .012 && invito.isActive()) invito.progress(1); } } })
    .to(q('testo'), { yPercent: -12, opacity: 0, duration: .13 }, .03).set(q('testo').querySelector('.azioni'), { visibility: 'hidden' }, .16)
    .fromTo(foglio, { scaleY: () => sy() }, { scaleY: () => sy(3.4), duration: .16, immediateRender: false }, .04)
    .fromTo(quadro, { scale: 1 }, { scale: 1.12, duration: .2 }, .04)
    .fromTo(foglio, { x, y, scaleX: sx }, { x: 0, y: 0, scaleX: 1, duration: .34, ease: 'power2.inOut', immediateRender: false }, .2).to(foglio, { scaleY: 1, duration: .34, ease: 'power2.inOut' }, .2)
    .to(quadro, { scale: 1.5, autoAlpha: 0, duration: .3, ease: 'power1.in' }, .24)
    .fromTo(foglio, { '--velo': 0 }, { '--velo': 1, duration: .12 }, .46).to(frase.words, { opacity: 1, duration: .04, stagger: .2 / frase.words.length }, .58).to({}, { duration: .03 }, .97);
}
