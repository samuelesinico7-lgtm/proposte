// La pressa lavora accanto al titolo; scorrendo ci si avvicina al pezzo, poi si vede il lotto finito.
import gsap from 'gsap';
import { palco } from '../palco';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return; const pre = el.querySelector<HTMLElement>('.pre')!, st = { z: 0 };
  palco(el, (tl) => tl.to(st, { z: 1, duration: .4, ease: 'power1.inOut', onUpdate: () => pre.dispatchEvent(new CustomEvent('scena', { detail: st.z })) }, .05), { a: .42, scala: 1.4, origine: '50% 50%' });
}
