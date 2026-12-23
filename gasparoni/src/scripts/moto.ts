// Regia delle animazioni. I comportamenti comuni sono attributi data-*; le scene complesse sono moduli caricati solo dove servono.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import './barra';
import './fluido';

declare global { interface Window { __moto?: boolean } }
window.__moto = true;
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 1 });
ScrollTrigger.config({ ignoreMobileResize: true });

const tutti = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene = import.meta.glob<{ default: (el: HTMLElement) => void }>('./scene/*.ts');

function comuni() {
  // Titoli: ogni riga sale da sotto.
  for (const el of tutti('[data-titolo]')) {
    gsap.set(el, { visibility: 'visible' });
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'rg', autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 112, duration: 1.05, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    });
  }
  // Testi che si accendono parola per parola seguendo lo scroll.
  for (const el of tutti('[data-parole]')) {
    SplitText.create(el, {
      type: 'words', autoSplit: true, aria: /^H\d$/.test(el.tagName) ? 'auto' : 'none',
      onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.5 } }),
    });
  }
  for (const el of tutti('[data-sale]')) gsap.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, delay: Number(el.dataset.sale) || 0, scrollTrigger: { trigger: el, start: el.getBoundingClientRect().top + scrollY < innerHeight ? 'top bottom' : 'top 90%', once: true } });
  for (const el of tutti('[data-entra]')) gsap.fromTo(el.children, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  for (const el of tutti('[data-linea]')) gsap.to(el, { scaleX: 1, duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  // Numeri che salgono fino al valore scritto nella pagina.
  for (const el of tutti('[data-conta]')) { const n = { v: 0 }, fine = el.textContent!, m = Number(el.dataset.conta); el.style.fontVariantNumeric = 'tabular-nums'; gsap.to(n, { v: m, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => { el.textContent = Math.round(n.v).toLocaleString('it-IT', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions); }, onComplete: () => { el.textContent = fine; } }); }
  // Le fotografie si scoprono dal basso.
  for (const el of tutti('figure .fot')) gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: el.parentElement, start: 'top 82%', once: true } });
}

async function avvia() {
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  if (ridotto) document.documentElement.classList.remove('mosso');
  if (!ridotto) comuni();
  // Le scene si caricano per conto proprio: se una non arriva, il resto della pagina non ne risente.
  for (const el of tutti('[data-scena]')) {
    scene[`./scene/${el.dataset.scena}.ts`]?.().then((m) => m.default(el)).catch((e) => console.warn('Scena non disponibile:', el.dataset.scena, e));
  }
  document.documentElement.classList.add('pronto');
  addEventListener('load', () => ScrollTrigger.refresh());
}
avvia().catch(() => document.documentElement.classList.remove('mosso'));
