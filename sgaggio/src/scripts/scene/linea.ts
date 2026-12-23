import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Schede dei processi e corsia dei granuli. La corsia gira solo mentre si vede.
export default function (el: HTMLElement) {
  const T = [...el.querySelectorAll<HTMLButtonElement>('[role=tab]')], P = [...el.querySelectorAll<HTMLElement>('[role=tabpanel]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tl: gsap.core.Tween | null = null, vede = false;
  function corsia(p: HTMLElement) {
    tl?.kill(); const c = p.querySelector<HTMLElement>('.corsia')!, S = [...p.querySelectorAll<HTMLElement>('li:not(.corsia)')], U = [...c.querySelectorAll<HTMLElement>('u')], z = c.getBoundingClientRect(), k = S[+p.dataset.pezzo!].getBoundingClientRect(), x1 = k.left - z.left + k.width * .42, x2 = z.width;
    U.forEach((q) => { q.className = ''; });
    if (fermo) { U.forEach((q, i) => { const x = x2 * i / U.length; q.classList.toggle('fatto', x > x1); gsap.set(q, { x, opacity: 1 }); }); return; }
    const giro = { p: 0 }, metti = U.map((q) => gsap.quickSetter(q, 'x', 'px')), W = x2 + 40; gsap.set(U, { opacity: 1 });
    // Una sola animazione muove tutte le palline: partono già sparse e cambiano forma alla macchina principale.
    tl = gsap.to(giro, { p: 1, duration: W / 105, ease: 'none', repeat: -1, paused: !vede, onUpdate: () => U.forEach((q, i) => { const x = ((giro.p + i / U.length) % 1) * W - 20; metti[i](x); q.classList.toggle('fatto', x > x1); }) });
  }
  const scegli = (i: number, fuoco = false) => { T.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; P[k].hidden = k !== i; }); if (fuoco) T[i].focus(); corsia(P[i]);
    if (!fermo) gsap.fromTo(P[i].querySelectorAll('.im img'), { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: .55, stagger: .05, clearProps: 'transform' }); ScrollTrigger.refresh(); };
  T.forEach((t, i) => { t.addEventListener('click', () => scegli(i)); t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); scegli((i + d + T.length) % T.length, true); } }); });
  corsia(P[0]);
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { vede = s.isActive; tl?.paused(!vede); } });
  let l = innerWidth, a = 0; addEventListener('resize', () => { if (innerWidth === l) return; l = innerWidth; clearTimeout(a); a = window.setTimeout(() => corsia(P.find((p) => !p.hidden)!), 200); });
}
