// La gru: si imposta il peso e si prova ad alzarlo. Oltre la portata il limitatore ferma la salita.
import gsap from 'gsap';
const it = (v: number) => Math.round(v).toLocaleString('it-IT', { useGrouping: 'always' } as any);

export default function (el: HTMLElement) {
  const r = el.querySelector<HTMLInputElement>('input[type=range]')!, b = el.querySelector<HTMLButtonElement>('[data-alza]')!, g = el.querySelector('[data-gancio]')!, funi = [...el.querySelectorAll('[data-fune]')], cassa = el.querySelector('[data-cassa]')!, kg = el.querySelector('[data-kg]')!, lum = el.querySelector('[data-luce]')!, dice = el.querySelector('[data-dice]')!, peso = el.querySelector('[data-peso]')!;
  const MAX = 5000, s = { y: 0 }, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches; let su = false;
  const pos = () => { g.setAttribute('transform', `translate(0 ${-s.y})`); funi.forEach((f) => f.setAttribute('y2', String(322 - s.y))); };
  const agg = () => { const v = Number(r.value), k = 0.62 + (v / 8000) * 0.62; peso.textContent = `${it(v)} kg`; kg.textContent = `${it(v)} kg`; cassa.setAttribute('transform', `translate(300 460) scale(${k})`); r.style.setProperty('--k', ((v - 500) / 7500) * 100 + '%'); r.setAttribute('aria-valuetext', `${it(v)} chili`); };
  const muovi = (y: number, d: number, e: string, f?: () => void) => { gsap.killTweensOf(s); if (fermo) { s.y = y; pos(); f?.(); } else gsap.to(s, { y, duration: d, ease: e, onUpdate: pos, onComplete: f }); };
  const stato = (c: 'ok' | 'stop' | 'giu', t: string) => { el.dataset.stato = c; lum.setAttribute('fill', c === 'stop' ? '#ff3b30' : c === 'ok' ? '#38d06f' : '#8c96ab'); dice.textContent = t; };
  const alza = () => {
    const v = Number(r.value);
    if (su) { su = false; b.textContent = 'Alza il carico'; muovi(0, 1.6, 'power2.inOut'); stato('giu', 'Carico a terra.'); return; }
    if (v > MAX) { stato('stop', `${it(v)} kg superano la portata di ${it(MAX)} kg. Il limitatore ha fermato la salita: si può solo scendere.`); if (!fermo) gsap.fromTo(s, { y: 0 }, { y: 5, duration: 0.09, yoyo: true, repeat: 3, onUpdate: pos, onComplete: () => { s.y = 0; pos(); } }); return; }
    su = true; b.textContent = 'Abbassa il carico'; stato('ok', v > MAX * 0.9 ? 'Dentro la portata, ma quasi al limite.' : 'Dentro la portata: il carico sale.'); muovi(190, 2.6, 'power2.inOut');
  };
  r.addEventListener('input', () => { agg(); if (su && Number(r.value) > MAX) { su = false; b.textContent = 'Alza il carico'; muovi(0, 0.9, 'power2.in'); stato('stop', 'Peso oltre la portata: il carico torna a terra.'); } });
  b.addEventListener('click', alza); agg(); pos(); stato('giu', 'Carico a terra.');
}
