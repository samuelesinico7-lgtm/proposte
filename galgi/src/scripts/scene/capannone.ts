import gsap from 'gsap';
// Il generale dà tensione, gli altri quattro accendono la loro zona. Se il generale scatta, si spegne tutto ma le leve restano dove sono.
export default function (el: HTMLElement) {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, gen = el.querySelector<HTMLButtonElement>('[data-gen]')!, L = [...el.querySelectorAll<HTMLButtonElement>('[data-linea]')], su = (b: Element) => b.getAttribute('aria-pressed') === 'true';
  const pale = gsap.to(el.querySelectorAll('.pala'), { rotation: 360, svgOrigin: '0 0', duration: 1.1, ease: 'none', repeat: -1, paused: true }), nas = gsap.to(el.querySelector('.nas'), { strokeDashoffset: -36, duration: .5, ease: 'none', repeat: -1, paused: true });
  const col = [...el.querySelectorAll<SVGGElement>('.col')], pos = { x: 0 }, metti = () => col.forEach((c) => { const x = (Number(c.dataset.x) + pos.x) % 750, f = Math.min(1, x / 40, (590 - x) / 40); c.setAttribute('transform', `translate(${Math.min(x, 570)} 0)`); c.style.opacity = String(Math.max(0, f)); }), pac = gsap.to(pos, { x: 750, duration: 10.4, ease: 'none', repeat: -1, paused: true, onUpdate: metti }); metti();
  // Sul telefono si inquadra la parte con tutte e quattro le zone, invece di tagliare l'ufficio.
  const svg = el.querySelector('svg')!, stretto = matchMedia('(max-width: 700px)'), inquadra = () => { svg.setAttribute('viewBox', stretto.matches ? '468 100 690 512' : '0 0 1200 620'); svg.setAttribute('preserveAspectRatio', stretto.matches ? 'xMidYMax meet' : 'xMidYMax slice'); }; inquadra(); stretto.addEventListener('change', inquadra);
  let vista = true; const agg = () => { const g = su(gen); L.forEach((b) => el.classList.toggle(b.dataset.linea!, g && su(b))); const k = (t: gsap.core.Tween, on: boolean) => { if (fermo) return; if (on && vista) t.play(); gsap.to(t, { timeScale: on ? 1 : 0, duration: on ? .8 : 1.4, overwrite: true, onComplete: () => { if (!on) t.pause(); } }); }; k(pale, g && su(L[2])); k(nas, g && su(L[1])); k(pac, g && su(L[1])); };
  const premi = (b: HTMLButtonElement, v = !su(b)) => { b.setAttribute('aria-pressed', String(v)); agg(); };
  [pale, nas, pac].forEach((t) => t.timeScale(0)); let toccato = false; [gen, ...L].forEach((b) => b.addEventListener('click', () => { toccato = true; premi(b); }));
  if (fermo) [gen, ...L].forEach((b) => premi(b, true)); else [gen, ...L].forEach((b, i) => setTimeout(() => { if (!toccato) premi(b, true); }, 900 + i * 420));
  new IntersectionObserver(([e]) => { vista = e.isIntersecting; if (!vista) [pale, nas, pac].forEach((t) => t.pause()); else agg(); }).observe(el);
}
