// Il motore gira piano da solo e accelera con lo scorrimento. Accanto, i testi accendono il gruppo di cui parlano.
import { stato, FASI } from '../../motore';

export default function (el: HTMLElement) {
  const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
  const manovella = q('[data-manovella]'), biella = q('[data-biella]'), pistone = q('[data-pistone]'), gas = q('[data-gas]'), nome = el.querySelector<HTMLElement>('[data-fase-nome]');
  const valv = (['asp', 'sca'] as const).map((k) => ({ k, v: q(`[data-valvola="${k}"]`), c: q(`[data-camma="${k}"]`), m: q(`[data-molla="${k}"]`) }));
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let g = 62, vel = 0, prima = 0, fase = -1, visto = false, id = 0, y = scrollY;

  const disegna = () => {
    const s = stato(g);
    manovella.setAttribute('transform', `translate(300 640) rotate(${s.manovella.toFixed(2)})`);
    biella.setAttribute('transform', `translate(${s.perno.x.toFixed(2)} ${s.perno.y.toFixed(2)}) rotate(${s.biella.toFixed(2)})`);
    pistone.setAttribute('transform', `translate(300 ${s.pistone.toFixed(2)})`);
    gas.setAttribute('d', `M216 284L300 250L384 284V${s.cielo.toFixed(1)}H216Z`);
    for (const { k, v, c, m } of valv) {
      const a = s[k];
      v.setAttribute('transform', `translate(0 ${a.h.toFixed(2)})`);
      c.setAttribute('transform', `translate(0 -210) rotate(${a.d.toFixed(2)})`);
      const p = (60 - a.h) / 7;
      m.setAttribute('d', 'M' + Array.from({ length: 8 }, (_, i) => `${i % 2 ? 15 : -15} ${(-106 - p * i).toFixed(1)}`).join('L'));
    }
    if (s.fase !== fase) { fase = s.fase; gas.setAttribute('data-fase', String(fase)); if (nome) nome.textContent = FASI[fase]; }
  };
  const giro = (t: number) => {
    const dt = Math.min(48, t - prima || 16); prima = t;
    vel += (0 - vel) * Math.min(1, dt / 260);
    g += (0.085 + vel) * dt; disegna();
    id = visto ? requestAnimationFrame(giro) : 0;
  };
  disegna();
  if (!fermo) {
    addEventListener('scroll', () => { const d = Math.abs(scrollY - y); y = scrollY; vel = Math.min(0.5, vel + d * 0.0016); }, { passive: true });
    new IntersectionObserver((e) => { visto = e[0].isIntersecting; if (visto && !id) { prima = performance.now(); id = requestAnimationFrame(giro); } }).observe(q('.motore'));
  }

  // Quale testo si sta leggendo: a metà schermo sul computer, sotto il disegno sul telefono.
  const passi = [...el.querySelectorAll<HTMLElement>('[data-passo]')], largo = matchMedia('(min-width: 901px)');
  let io: IntersectionObserver | undefined;
  const osserva = () => {
    io?.disconnect();
    io = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) el.dataset.ora = (x.target as HTMLElement).dataset.passo; }), { rootMargin: largo.matches ? '-50% 0px -49% 0px' : '-74% 0px -25% 0px' });
    passi.forEach((p) => io!.observe(p));
  };
  osserva(); largo.addEventListener('change', osserva);
}
