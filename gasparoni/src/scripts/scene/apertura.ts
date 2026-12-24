// Il cancello si apre verso la villa, si percorre il viale, si arriva al ferro.
import gsap from 'gsap';
import { palco } from '../palco';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return; const [s, d] = [...el.querySelectorAll<HTMLElement>('[data-anta]')];
  const invito = gsap.timeline({ delay: .9 }).to(s, { rotateY: 34, duration: 1.7, ease: 'power3.inOut' }).to(d, { rotateY: -26, duration: 1.7, ease: 'power3.inOut' }, .12).to(s, { rotateY: 24, duration: 1.4, ease: 'sine.inOut' }, 1.75).to(d, { rotateY: -18, duration: 1.4, ease: 'sine.inOut' }, 1.85);
  palco(el, (tl) => { tl.fromTo(s, { rotateY: 24 }, { rotateY: 84, duration: .3, ease: 'power1.inOut', immediateRender: false }, .03).fromTo(d, { rotateY: -18 }, { rotateY: -84, duration: .3, ease: 'power1.inOut', immediateRender: false }, .06); }, { a: .34, scala: 6.5, origine: '50% 57%' }, invito);
}
