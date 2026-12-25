// Avvisa subito se il pezzo da tornire supera le misure massime del tornio.
export default function (el: HTMLElement) {
  const q = (n: string) => el.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${n}"]`)!, e = el.querySelector<HTMLElement>('[data-esito]')!, base = e.textContent!;
  const agg = () => { const t = q('lavorazione').value === 'Tornitura', d = Number(q('diametro').value), l = Number(q('lunghezza').value), no = t && (d > 650 || l > 3000), si = t && d > 0 && l > 0 && !no; e.toggleAttribute('data-no', no); e.textContent = no ? 'Il pezzo supera le misure del nostro tornio. Scriveteci lo stesso: vi diciamo se c\'è un\'alternativa.' : si ? `Ø ${d} x ${l} mm: il pezzo ci sta.` : base; };
  el.addEventListener('input', agg); agg();
}
