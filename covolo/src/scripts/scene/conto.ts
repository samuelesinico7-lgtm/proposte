// Conta rotoli, pali e superficie. Mostra una fascia di prezzo solo se in catalogo.ts c'è il listino dell'azienda.
const PASSO = 2.5; // metri tra un palo e l'altro: valore indicativo, da confermare con l'azienda
const ROTOLO: Record<string, number> = { 'Rete romboidale 50×50': 25, 'Rete elettrosaldata 50×100': 25, 'Rete esagonale': 50 };
export default function (el: HTMLElement) {
  const f = el.closest('form')!, m = f.elements.namedItem('metri') as HTMLInputElement, h = f.elements.namedItem('altezza') as HTMLInputElement, r = f.elements.namedItem('rete') as HTMLSelectElement, L = JSON.parse(el.dataset.listino!) as Record<string, [number, number] | null>, vuoto = el.innerHTML, n = (v: number) => v.toLocaleString('it-IT', { maximumFractionDigits: 1 });
  const q = new URLSearchParams(location.search).get('rete'); if (q && ![...r.options].some((o) => o.value === q)) { r.add(new Option(q, q)); r.value = q; }
  const conta = () => { const a = +m.value, b = +h.value; if (!(a > 0)) { el.innerHTML = vuoto; return; } const D: [string, string][] = [], ro = ROTOLO[r.value]; if (ro) D.push([`Rotoli da ${ro} m`, n(Math.ceil(a / ro))]); if (!/Gabbioni|cancello/i.test(r.value)) D.push(['Pali', 'circa ' + n(Math.ceil(a / PASSO) + 1)]); if (b > 0) D.push(['Superficie', n((a * b) / 100) + ' m²']); const p = L[r.selectedOptions[0]?.dataset.k || '']; D.push(['Fascia di prezzo', p ? `${n(a * p[0])}-${n(a * p[1])} €` : '[Listino da inserire]']); el.innerHTML = `<dl>${D.map(([x, y]) => `<div><dt>${x}</dt><dd>${y}</dd></div>`).join('')}</dl><p class="muted">Conto indicativo, con un palo ogni ${n(PASSO)} m [da confermare]. Il prezzo vero lo fa Covolo dopo aver visto il posto.</p>`; };
  f.addEventListener('input', conta); setTimeout(conta, 60);
}
