import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { gomma } from '../gomma';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!, box = q('[data-gomma]'), c = q<HTMLCanvasElement>('canvas'), pista = q('[data-pista]'), g = gomma(c), st = { y: 0, entra: 0, su: 1 }; let H = 0, L = 0, T0 = 0, A = 0;
  const misura = () => { H = el.querySelector('.palco')!.clientHeight; L = box.offsetWidth; A = box.offsetHeight; T0 = box.offsetTop; g?.misura(); posa(); };
  // y: strada percorsa in pixel. Il lato che vediamo gira della stessa misura e l'impronta arriva fin sotto la gomma.
  const posa = () => { const y = st.y * (H - T0 + A * .1) - (1 - st.entra) * innerHeight * .55; box.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`; const sotto = T0 + y + A * .5, sopra = Math.max(0, (T0 + A * .5) * st.su); pista.style.clipPath = `inset(${Math.min(sopra, H).toFixed(1)}px 0 ${Math.max(0, H - sotto).toFixed(1)}px 0)`; if (g) { g.giro = -y / (L / 2); g.disegna(); } };
  if (g) box.classList.add('viva'); misura(); ScrollTrigger.addEventListener('refresh', misura);
  gsap.to(st, { entra: 1, duration: 1.7, ease: 'power3.out', onUpdate: posa });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 } });
  tl.to(q('[data-testo]'), { autoAlpha: 0, y: -50, duration: .1 }, .03).to(st, { su: 0, duration: .12 }, .05).to(st, { y: 1, duration: .5, ease: 'power1.in', onUpdate: posa }, 0)
    .to(pista, { scale: 5.5, transformOrigin: '50% 50%', duration: .22, ease: 'power2.in' }, .48).to(q('[data-nero]'), { opacity: 1, duration: .1 }, .6).fromTo(q('[data-fine]'), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .1 }, .72).to({}, { duration: .12 }, .88);

}
