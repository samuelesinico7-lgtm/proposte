// Gli scuri della facciata: si aprono all'arrivo, si comandano col pulsante e si accostano quando si scorre via.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function (el: HTMLElement) {
  const ante = [...el.querySelectorAll<HTMLElement>('.anta')], ombre = [...el.querySelectorAll<HTMLElement>('.ombra')];
  const b = el.querySelector<HTMLButtonElement>('[data-scuri]')!, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const s = { apre: 0, via: 0 };
  const disegna = () => {
    const a = s.apre * (1 - s.via * 0.62);
    ante.forEach((x, i) => { const g = a * 171 * (i ? 1 : -1); x.style.transform = `rotateY(${g}deg)`; x.style.setProperty('--b', String(0.72 + 0.28 * Math.abs(Math.cos((g * Math.PI) / 180)))); });
    ombre.forEach((x) => { x.style.opacity = String(Math.max(0, (a - 0.5) * 1.5)); });
  };
  const scrivi = (aperti: boolean) => { b.textContent = aperti ? 'Chiudi gli scuri' : 'Apri gli scuri'; b.dataset.stato = aperti ? 'aperti' : 'chiusi'; };
  const muovi = (v: number, t: number, ritardo = 0) => { scrivi(v === 1); gsap.killTweensOf(s, 'apre'); if (fermo) { s.apre = v; disegna(); return; } gsap.to(s, { apre: v, duration: t, delay: ritardo, ease: v ? 'power2.inOut' : 'power3.inOut', onUpdate: disegna }); };
  disegna();
  muovi(1, 2.4, 0.5);
  b.addEventListener('click', () => muovi(b.dataset.stato === 'aperti' ? 0 : 1, 1.6));
  if (!fermo && matchMedia('(hover: hover)').matches) ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom 20%', scrub: 0.4, onUpdate: (t) => { s.via = t.progress; disegna(); } });
}
