// Il laser taglia la lamiera: ogni pezzo si stacca, cade e lascia vedere cosa c'è dietro.
import gsap from 'gsap';
import { forme, traccia, type Motivo } from '../tracciati';

const NS = 'http://www.w3.org/2000/svg';
export default function (el: HTMLElement) {
  const svg = el.querySelector<SVGSVGElement>('.lam svg')!, foro = svg.querySelector('[data-fori]')!, pezzi = svg.querySelector('[data-pezzi]')!, taglio = svg.querySelector<SVGPathElement>('[data-taglio]')!, testa = svg.querySelector<SVGGElement>('[data-testa]')!, b = el.querySelector<HTMLButtonElement>('[data-altro]')!;
  const ordine = b.dataset.altro!.split(',') as Motivo[], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [, , W, H] = svg.getAttribute('viewBox')!.split(' ').map(Number);
  let n = 0, tl: gsap.core.Tween | undefined;

  const vai = (m: Motivo) => {
    tl?.kill(); gsap.killTweensOf(pezzi.children); pezzi.replaceChildren();
    const k = 9.4, nx = Math.round(W / (k * 100)), ny = Math.ceil(H / (k * 100)), F: string[] = [];
    for (let r = 0; r < ny; r++) for (let c = 0; c < nx; c++) for (const p of forme(m)) F.push(traccia(p, W / nx / 100, H / ny / 100, (c * W) / nx, (r * H) / ny));
    foro.setAttribute('d', F.join(''));
    if (fermo) { testa.style.opacity = '0'; return; }
    const P = F.map((d) => { const x = document.createElementNS(NS, 'path'); x.setAttribute('d', d); pezzi.append(x); return x; }), L = P.map((x) => x.getTotalLength()), tot = L.reduce((a, x) => a + x, 0), o = { s: 0 };
    let i = 0, prima = 0;
    const cade = (x: SVGPathElement) => gsap.to(x, { y: 260 + Math.random() * 160, rotation: (Math.random() - 0.5) * 80, transformOrigin: '50% 50%', autoAlpha: 0, duration: 0.75, ease: 'power2.in', onComplete: () => x.remove() });
    testa.style.opacity = '1'; taglio.style.opacity = '1';
    tl = gsap.to(o, {
      s: tot, duration: 6.5, ease: 'sine.inOut', onUpdate: () => {
        while (i < P.length - 1 && o.s > prima + L[i]) { cade(P[i]); prima += L[i]; i++; }
        const q = Math.min(L[i], o.s - prima), z = P[i].getPointAtLength(q);
        taglio.setAttribute('d', F[i]); taglio.setAttribute('stroke-dasharray', `${q} ${L[i]}`);
        testa.setAttribute('transform', `translate(${z.x} ${z.y})`);
      },
      onComplete: () => { cade(P[i]); gsap.to([testa, taglio], { opacity: 0, duration: 0.3 }); },
    });
  };
  vai(ordine[0]);
  b.addEventListener('click', () => { n = (n + 1) % ordine.length; vai(ordine[n]); });
}
