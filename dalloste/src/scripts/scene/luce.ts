// La stanza passa da chiusa a socchiusa ad aperta seguendo il cursore.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function (el: HTMLElement) {
  const r = el.querySelector<HTMLInputElement>('input')!, im = [...el.querySelectorAll<HTMLElement>('.stz')], n = el.querySelector('[data-nome]')!, d = el.querySelector('[data-dice]')!;
  const T: [number, string, string][] = [[0, 'Chiusi', 'Buio per dormire anche di giorno, e una barriera in più quando siete via.'], [30, 'Accostati', 'Entra una lama di luce. D\'estate la stanza resta all\'ombra e l\'aria passa.'], [70, 'Aperti', 'Il sole entra fino al divano. D\'inverno scalda la stanza.']];
  let ora = -1, toccato = false;
  const vai = (v: number) => {
    im[1].style.opacity = String(Math.min(1, v / 45)); im[2].style.opacity = String(Math.max(0, (v - 45) / 55)); r.style.setProperty('--k', v + '%');
    const i = T.reduce((a, x, k) => (v >= x[0] ? k : a), 0);
    if (i !== ora) { ora = i; n.textContent = T[i][1]; d.textContent = T[i][2]; r.setAttribute('aria-valuetext', 'Scuri ' + T[i][1].toLowerCase()); }
  };
  vai(Number(r.value));
  r.addEventListener('input', () => { toccato = true; gsap.killTweensOf(o); vai(Number(r.value)); });
  const o = { v: 0 };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { r.value = '100'; vai(100); return; }
  ScrollTrigger.create({ trigger: el, start: 'top 45%', once: true, onEnter: () => { if (!toccato) gsap.to(o, { v: 100, duration: 4.2, ease: 'power1.inOut', onUpdate: () => { r.value = String(Math.round(o.v)); vai(o.v); } }); } });
}
