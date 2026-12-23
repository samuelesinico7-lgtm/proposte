// Il foro passa da ovale e rigato a rotondo; alla fine arriva il pistone della misura nuova.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function (el: HTMLElement) {
  const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
  const buco = q('[data-buco]'), pist = q('[data-pist]'), mola = q('[data-mola]'), r = q<HTMLInputElement>('[data-cursore]'), nome = q('[data-stato]'), spiega = q('[data-spiega]');
  const stati: [number, string, string][] = [
    [0, 'Consumato', 'Il foro è ovale e le fasce non toccano ovunque: di lì passano olio e gas.'],
    [12, 'In lavorazione', 'L\'utensile gira nel cilindro e porta via il materiale fino alla linea arancione.'],
    [72, 'Rettificato', 'Il foro è di nuovo rotondo, un po\' più largo di prima.'],
    [92, 'Con il pistone nuovo', 'Un pistone maggiorato, scelto sulla misura nuova, chiude come deve.'],
  ];
  let ora = -1;
  const disegna = (v: number) => {
    const t = Math.min(1, Math.max(0, (v - 6) / 66)), punti: string[] = [], angolo = t * Math.PI * 2 * 5;
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2, grezzo = 124 + 9 * Math.cos(a) ** 2 + (Math.sin(a * 23) > 0.9 ? 2.5 : 0), fatto = grezzo + (138 - grezzo) * t;
      punti.push(`${(320 + fatto * Math.cos(a)).toFixed(1)} ${(200 + fatto * Math.sin(a)).toFixed(1)}`);
    }
    buco.setAttribute('d', `M${punti.join('L')}Z`);
    const fuori = v < 6 ? 0 : v > 74 ? 0 : 1, rr = 102 + 14 * t;
    mola.setAttribute('transform', `translate(${320 + rr * Math.cos(angolo)} ${200 + rr * Math.sin(angolo)})`);
    (mola as SVGElement).style.opacity = String(fuori);
    const p = v < 6 ? 1 : v > 86 ? Math.min(1, (v - 86) / 10) : 0;
    pist.setAttribute('r', String(v < 50 ? 116 : 134));
    for (const x of [pist, q('.cava')]) (x as SVGElement).style.opacity = String(p);
    r.style.setProperty('--k', v + '%');
    const s = stati.reduce((n, x, i) => (v >= x[0] ? i : n), 0);
    if (s !== ora) { ora = s; nome.textContent = stati[s][1]; spiega.textContent = stati[s][2]; }
  };
  disegna(0);
  const o = { v: 0 };
  let demo: gsap.core.Tween | undefined;
  let toccato = false;
  r.addEventListener('input', () => { toccato = true; demo?.kill(); disegna(Number(r.value)); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // La prima volta si muove da solo, così si capisce cosa fa.
  ScrollTrigger.create({ trigger: el, start: 'top 60%', once: true, onEnter: () => { if (toccato) return; demo = gsap.to(o, { v: 100, duration: 5.5, ease: 'power1.inOut', onUpdate: () => { r.value = String(Math.round(o.v)); disegna(o.v); } }); } });
}
