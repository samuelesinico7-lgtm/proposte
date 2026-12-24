// La zanzariera scende, poi ci si avvicina fino a vedere la maglia.
import gsap from 'gsap';
import { palco } from '../palco';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const rete = el.querySelector('[data-rete]')!, barra = el.querySelector('[data-barra]')!, st = { v: .02 }, SU = 3.9, GIU = 84.6;
  const posa = () => { const y = SU + (GIU - SU) * st.v; gsap.set(rete, { clipPath: `inset(${SU}% 27.86% ${100 - y}% 27.86%)` }); gsap.set(barra, { yPercent: y - 4.1 }); }; posa();
  const invito = gsap.timeline({ delay: .8 }).to(st, { v: .46, duration: 2, ease: 'power2.inOut', onUpdate: posa });
  palco(el, (tl, q) => { tl.fromTo(st, { v: .46 }, { v: 1, duration: .24, ease: 'power1.inOut', immediateRender: false, onUpdate: posa }, .04).to(q('quadro'), { x: 0, duration: .26, ease: 'power1.inOut' }, .06); }, { a: .37, scala: 6, origine: '50% 42%' }, invito);
}
