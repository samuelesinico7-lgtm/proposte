type P = [string, string, string, string, string, number, string[]];
const K = 'mineralgemm-lista', euro = (v: number) => v.toLocaleString('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: v % 1 ? 2 : 0 });
export default function (el: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!, T = new Map((JSON.parse($('[data-catalogo]').textContent!) as P[]).map((p) => [p[0], p]));
  const det = $<HTMLDialogElement>('[data-dettaglio]'), lis = $<HTMLDialogElement>('[data-lista]'), img = (i: string, w: number) => `${el.dataset.img}${i}-${w}.webp`;
  let L: string[] = []; try { L = (JSON.parse(localStorage.getItem(K) || '[]') as string[]).filter((i) => T.has(i)); } catch { /* memoria non disponibile */ }
  let corrente = '';
  const wa = (t: string) => `https://wa.me/${el.dataset.wa}?text=${encodeURIComponent(t)}`;
  const crea = (t: string, p: Record<string, string> = {}, x = '') => { const e = document.createElement(t); for (const k in p) e.setAttribute(k, p[k]); e.textContent = x; return e; };
  function aggiorna() {
    try { localStorage.setItem(K, JSON.stringify(L)); } catch { /* resta per questa visita */ }
    document.querySelectorAll<HTMLElement>('[data-aggiungi]').forEach((b) => b.setAttribute('aria-pressed', String(L.includes(b.dataset.aggiungi!))));
    const a = $('[data-apri-lista]'); a.hidden = !L.length; a.querySelector('[data-n]')!.textContent = String(L.length);
    const m = $('[data-metti]'); m.textContent = L.includes(corrente) ? 'Togli dalla lista' : 'Metti in lista';
    const tot = L.reduce((s, i) => s + T.get(i)![5], 0); $('[data-tot]').textContent = euro(tot);
    $('[data-voci]').replaceChildren(...L.map((i) => { const p = T.get(i)!, li = crea('li'), b = crea('button', { type: 'button', 'aria-label': 'Togli ' + p[1] }, '×'); b.onclick = () => { cambia(i); if (!L.length) lis.close(); else $<HTMLElement>('[data-voci] button, [data-chiudi]').focus(); }; li.append(crea('img', { src: img(i, 240), alt: '' }), crea('span', {}, p[1]), crea('b', {}, euro(p[5])), b); return li; }));
    const t = `Buongiorno, mi interessano questi pezzi:\n\n${L.map((i) => { const p = T.get(i)!; return `- ${p[1]}, ${euro(p[5])} (n. ${i})`; }).join('\n')}\n\nTotale: ${euro(tot)}\n\nSono disponibili?`;
    $<HTMLAnchorElement>('[data-wa-lista]').href = wa(t); $<HTMLAnchorElement>('[data-mail-lista]').href = `mailto:${el.dataset.mail}?subject=${encodeURIComponent('Richiesta dal catalogo')}&body=${encodeURIComponent(t)}`;
  }
  const cambia = (i: string) => { L = L.includes(i) ? L.filter((x) => x !== i) : [...L, i]; aggiorna(); };
  function apri(i: string) {
    const p = T.get(i); if (!p) return; corrente = i; const f = $<HTMLImageElement>('[data-foto]'); f.src = img(i, 480); f.alt = p[1]; $('[data-nome]').textContent = p[1]; $('[data-prezzo]').textContent = euro(p[5]);
    $('[data-dati]').replaceChildren(...([['Tipo', p[2]], ['Provenienza', p[3]], ['Misure', p[4] && 'circa ' + p[4]], ['Note', p[6].join('. ')], ['Numero', i]] as [string, string][]).filter((r) => r[1]).map(([a, b]) => { const r = crea('div'); r.append(crea('dt', {}, a), crea('dd', {}, b)); return r; }));
    $<HTMLAnchorElement>('[data-chiedi]').href = wa(`Buongiorno, è disponibile questo pezzo?\n${p[1]}, ${euro(p[5])} (n. ${i})`); aggiorna(); if (!det.open) det.showModal(); $('[data-nome]').focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => { const t = e.target as HTMLElement, a = t.closest<HTMLElement>('[data-apri-pietra]'), b = t.closest<HTMLElement>('[data-aggiungi]'); if (b) cambia(b.dataset.aggiungi!); else if (a && !(e.metaKey || e.ctrlKey)) { e.preventDefault(); apri(a.dataset.apriPietra!); } });
  addEventListener('pietra', (e) => apri((e as CustomEvent<string>).detail));
  $('[data-metti]').onclick = () => cambia(corrente); $('[data-apri-lista]').onclick = () => lis.showModal();
  for (const d of [det, lis]) d.addEventListener('click', (e) => { if (e.target === d || (e.target as HTMLElement).closest('[data-chiudi]')) d.close(); });
  aggiorna(); const h = /^#p-(\w+)$/.exec(location.hash); if (h) apri(h[1]);
}
