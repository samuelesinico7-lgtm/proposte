import { FINITURE, Tavolo } from '../tavolo';
import { trascina } from './tavola';
export default function (el: HTMLElement) {
  const cv = el.querySelector<HTMLCanvasElement>('canvas')!, bt = [...el.querySelectorAll<HTMLButtonElement>('[data-f]')], nome = el.querySelector<HTMLElement>('[data-nome]')!; let t: Tavolo | undefined, f = 'medio'; bt.forEach((b, i) => (b.tabIndex = i === 1 ? 0 : -1));
  const va = (b: HTMLButtonElement) => { f = b.dataset.f!; bt.forEach((x) => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); nome.textContent = FINITURE[f].n; t?.set({ base: f, piano: FINITURE[f].lacca ? 'medio' : f }); };
  bt.forEach((b, i) => { b.addEventListener('click', () => va(b)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = bt[(i + d + bt.length) % bt.length]; n.focus(); va(n); } }); });
  // La seconda scena 3D nasce solo quando serve.
  new IntersectionObserver(async (e, o) => { if (!e.some((x) => x.isIntersecting)) return; o.disconnect(); const k = new Tavolo(cv, { l: 1.8, p: .95, g: 'tornita', piano: 'medio', base: 'medio', ap: 0, ant: 1, cass: 2, piatti: false }); k.giro = .55; k.alto = .3; k.margine = 1.06; k.r.toneMappingExposure = 1.15; (cv as HTMLCanvasElement & { tavolo?: Tavolo }).tavolo = k; await k.pronto(); t = k; t.set({ base: f, piano: FINITURE[f].lacca ? 'medio' : f }); trascina(cv, k); }, { rootMargin: '400px' }).observe(cv);
}
