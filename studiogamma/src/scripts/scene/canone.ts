// Dalle risposte alla categoria di macchina e, se il listino è compilato, al canone.
const it = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0, useGrouping: 'always' } as Intl.NumberFormatOptions);
export default function (el: HTMLElement) {
  const v = (n: string) => el.querySelector<HTMLInputElement>(`[name=${n}]`)!, t = (s: string, x: string) => (el.querySelector(s)!.textContent = x), L = JSON.parse(el.dataset.listino!), q = new URLSearchParams(location.search); if (q.get('pagine')) v('pagine').value = q.get('pagine')!; if (q.get('colore')) v('colore').value = q.get('colore')!;
  const agg = () => { const p = Number(v('pagine').value.replace(/\D/g, '')) || 0, c = +v('colore').value, f = v('formato').value; t('[data-co]', c + '%'); const col = Math.round((p * c) / 100), nome = f.startsWith('Più') ? 'Un plotter' : p >= 60000 ? 'Una macchina da produzione' : `Una multifunzione ${f} ${c ? 'a colori' : 'in bianco e nero'}`;
    t('[data-m]', p ? nome : 'Scrivete le pagine al mese'); t('[data-d]', p ? `${it.format(p - col)} pagine in bianco e nero e ${it.format(col)} a colori al mese.` : ''); const ok = L.base !== null && L.pagBN !== null && L.pagColore !== null; t('[data-e]', p ? (ok ? `Canone indicativo: ${it.format(L.base + (p - col) * L.pagBN + col * L.pagColore)} € al mese, IVA esclusa.` : 'Canone: [listino da inserire]. Intanto la richiesta parte già con questi numeri.') : ''); };
  el.addEventListener('input', agg); agg();
}
