// In home la stanza cambia pavimento da sola, poi porta al simulatore con la stessa composizione.
import { apriStanza } from '../../pavimento/stanza';
import { base, pavimento, type Scelta } from '../../pavimento/pavimento';
import { inCodice } from '../../pavimento/codice';
export default function (el: HTMLElement) {
  const cv = el.querySelector('canvas')!, link = el.querySelector<HTMLAnchorElement>('[data-vai]')!, bot = [...el.querySelectorAll<HTMLButtonElement>('[data-idea]')], idee: Scelta[] = JSON.parse(el.dataset.idee!).map((x: Partial<Scelta>) => ({ ...base, ...x })), lato = innerWidth < 900 ? 2048 : 3072; let st: ReturnType<typeof apriStanza> = null, i = 0, auto: ReturnType<typeof setInterval> | undefined, mano = false, occupato = false;
  const metti = async (n: number, subito = false) => { if (occupato || !st) return; occupato = true; i = n; const s = idee[n]; bot.forEach((b, k) => b.setAttribute('aria-pressed', String(k === n))); link.href = link.href.split('#')[0] + '#' + inCodice(s); await new Promise((r) => requestAnimationFrame(r)); st.mostra(pavimento(s, lato), s.lucido / 100, subito); setTimeout(() => (occupato = false), subito ? 0 : 1500); };
  const vista = new IntersectionObserver(async ([e]) => { if (!e.isIntersecting) return; vista.disconnect(); await document.fonts.load('60px Yesteryear').catch(() => {}); st = apriStanza(cv); if (!st) { el.classList.add('fermo'); return; } st.misura(); await st.stanza(idee[0].stanza); await metti(0, true); el.classList.add('pronto'); new ResizeObserver(() => st!.misura()).observe(cv);
    new IntersectionObserver(([v]) => { clearInterval(auto); if (v.isIntersecting && !mano && !matchMedia('(prefers-reduced-motion: reduce)').matches) auto = setInterval(() => metti((i + 1) % idee.length), 4200); }, { threshold: .4 }).observe(cv); }, { rootMargin: '60%' }); vista.observe(el);
  bot.forEach((b, k) => b.addEventListener('click', () => { mano = true; clearInterval(auto); metti(k); }));
}
