// Il nastro: prodotti e maglie si muovono insieme. Lo scroll lo spinge in avanti o indietro.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const f = el.querySelector<HTMLElement>('[data-fila]')!, m = el.querySelector<HTMLElement>('[data-maglie]')!; let x = 0, v = 0, vista = false, w = 1; const mis = () => (w = f.scrollWidth / 2 || 1); mis(); addEventListener('resize', mis);
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { vista = s.isActive; mis(); }, onUpdate: (s) => { v = gsap.utils.clamp(-900, 900, s.getVelocity() * .35); } });
  gsap.ticker.add((_, d) => { if (!vista) return; v *= .94; x = (((x + (60 + v) * d / 1000) % w) + w) % w; f.style.transform = `translate3d(${-w + x}px,0,0)`; m.style.backgroundPosition = `${x % 34}px 0`; });
}
