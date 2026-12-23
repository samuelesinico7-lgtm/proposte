// La cassettiera: si sceglie un frontale, quello aperto si chiude e il nuovo esce.
import gsap from 'gsap';

export default function (el: HTMLElement) {
  const T = [...el.querySelectorAll<HTMLButtonElement>('[role=tab]')], P = [...el.querySelectorAll<HTMLElement>('[role=tabpanel]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ora = 0;
  const segna = (i: number) => { T.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); };
  const apri = (i: number, subito = false) => {
    if (i === ora && !subito) return;
    const via = P[ora], su = P[i]; segna(i);
    gsap.killTweensOf(P); P.forEach((p) => { if (p !== via && p !== su) p.hidden = true; });
    if (fermo) { via.hidden = via !== su; su.hidden = false; ora = i; return; }
    const entra = () => { P.forEach((p) => (p.hidden = p !== su)); gsap.fromTo(su, { yPercent: 104 }, { yPercent: 0, duration: 0.85, ease: 'power3.out' }); };
    if (subito) gsap.delayedCall(0.35, entra); else gsap.to(via, { yPercent: 104, duration: 0.34, ease: 'power2.in', onComplete: entra });
    ora = i;
  };
  if (!fermo) gsap.set(P[0], { yPercent: 104 });
  apri(0, true);
  T.forEach((t, i) => t.addEventListener('click', () => apri(i)));
  el.querySelector('[role=tablist]')!.addEventListener('keydown', (e) => { const k = (e as KeyboardEvent).key, d = k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0; if (d) { const i = (ora + d + T.length) % T.length; apri(i); T[i].focus(); e.preventDefault(); } });
}
