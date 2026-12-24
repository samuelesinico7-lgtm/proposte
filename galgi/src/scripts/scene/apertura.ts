// Il fronte del quadro si apre anta dopo anta, poi si entra nel rame.
import gsap from 'gsap';
import { palco } from '../palco';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(`[data-${s}]`)!, chiuso = q('chiuso'), aperto = q('aperto'), foto = chiuso.querySelector('img')!, pc = (v: number) => `${(v * 100).toFixed(3)}%`;
  // Quattro angoli per anta, misurati sull'immagine: basso sinistra, basso destra, alto destra, alto sinistra.
  const P: [number, number][][] = JSON.parse(el.dataset.porte!); const ante: HTMLElement[] = [];
  const monta = () => {
    const src = `url("${foto.currentSrc || foto.src}")`; if (ante.length) { ante.forEach((a) => (a.style.backgroundImage = src)); return; }
    for (const [a, b, c, d] of P) {
      const x0 = Math.min(a[0], d[0]), x1 = Math.max(b[0], c[0]), w = x1 - x0, n = document.createElement('div'), p = ([x, y]: [number, number]) => `${pc((x - x0) / w)} ${pc(y)}`;
      Object.assign(n.style, { position: 'absolute', top: '0', height: '100%', left: pc(x0), width: pc(w), backgroundImage: src, backgroundSize: `${pc(1 / w)} 100%`, backgroundPosition: `${pc(x0 / (1 - w))} 0`, clipPath: `polygon(${[a, b, c, d].map((v) => p(v as [number, number])).join(',')})`, transformOrigin: `0 ${pc((a[1] + d[1]) / 2)}`, backfaceVisibility: 'hidden' });
      ante.push(n); q('quadro').append(n);
    }
    const vani = P.map((v) => v.map(([x, y]) => `${pc(x)} ${pc(y)}`)); chiuso.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${vani.map((v) => [...v, v[0], '0 0'].join(',')).join(',')})`; aperto.style.visibility = 'visible';
    const giro = [...ante].reverse(); gsap.set(ante, { transformPerspective: 1500 });
    const invito = gsap.timeline({ delay: .9 }).fromTo(giro[0], { rotateY: 0 }, { rotateY: -52, duration: 1.6, ease: 'power3.inOut' }).to(giro[0], { rotateY: -38, duration: 1.3, ease: 'sine.inOut' });
    palco(el, (tl) => { tl.set(q('notte'), { visibility: 'visible' }, .05).to([q('buio'), q('notte')], { opacity: 1, duration: .24 }, .06); giro.forEach((a, i) => tl.to(a, { rotateY: -112, duration: .16, ease: 'power1.inOut' }, .03 + i * .06)); tl.to(chiuso, { autoAlpha: 0, duration: .12 }, .36); }, { a: .5, scala: 3.2, origine: '27% 34%' }, invito);
  };
  if (foto.complete && foto.naturalWidth) monta(); else foto.addEventListener('load', monta, { once: true }); foto.addEventListener('load', () => ante.length && monta());
}
