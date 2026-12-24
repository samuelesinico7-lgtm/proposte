// Lookbook: si sfoglia di lato con dito, frecce o pulsanti. Le collezioni scelte passano già scritte ai contatti.
export default function (el: HTMLElement) {
  const st = el.querySelector<HTMLElement>('[data-striscia]')!, P = [...st.children] as HTMLElement[], n = el.querySelector('[data-num]')!, B = [...el.querySelectorAll<HTMLButtonElement>('[data-vai]')], S = new Set<string>(), inv = el.querySelector<HTMLAnchorElement>('[data-invia]')!, dolce: ScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; let k = 0;
  const agg = () => { k = P.reduce((m, p, i) => (Math.abs(p.offsetLeft - st.scrollLeft) < Math.abs(P[m].offsetLeft - st.scrollLeft) ? i : m), 0); n.textContent = `${k + 1} di ${P.length}`; B.forEach((b) => { b.disabled = b.dataset.vai === '-1' ? k === 0 : k === P.length - 1; }); };
  st.addEventListener('scroll', () => requestAnimationFrame(agg), { passive: true }); B.forEach((b) => b.addEventListener('click', () => st.scrollTo({ left: P[k + Number(b.dataset.vai)]?.offsetLeft ?? 0, behavior: dolce })));
  el.querySelectorAll<HTMLButtonElement>('[data-metti]').forEach((b) => b.addEventListener('click', () => { const c = b.dataset.metti!; S.has(c) ? S.delete(c) : S.add(c); b.setAttribute('aria-pressed', String(S.has(c))); b.textContent = S.has(c) ? 'Nel campionario' : 'Aggiungi al campionario'; inv.hidden = !S.size; inv.textContent = `Chiedi il campionario (${S.size})`; inv.href = `${inv.dataset.h}?collezioni=${encodeURIComponent([...S].join(', '))}`; }));
  agg(); addEventListener('resize', agg);
}
