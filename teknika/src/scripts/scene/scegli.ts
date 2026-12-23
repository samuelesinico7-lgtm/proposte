// Dalla portata della gru al limitatore adatto: tiro sulla fune = portata / numero di tratti.
interface M { n: string; tipo: string; min: number; max: number; d1: number; d2: number }
const it = (v: number) => Math.round(v).toLocaleString('it-IT', { useGrouping: 'always' } as any);

export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, L: M[] = JSON.parse(el.dataset.modelli!), q = (k: string) => el.querySelector(`[data-r=${k}]`)!, a = el.querySelector<HTMLAnchorElement>('[data-manda]')!, dove = a.getAttribute('href')!;
  const num = (n: string) => { const i = f.elements.namedItem(n) as HTMLInputElement, v = Number(i.value.replace(',', '.')); return Math.min(Number(i.max), Math.max(Number(i.min), Number.isFinite(v) ? v : Number(i.min))); }, sel = (n: string) => (f.elements.namedItem(n) as RadioNodeList).value;
  const conta = () => {
    const p = num('portata'), t = Number(sel('tratti')), d = num('fune'), tipo = sel('tipo'), tiro = p / t;
    const stessi = L.filter((m) => m.tipo === tipo), perFune = stessi.find((m) => d >= m.d1 && d <= m.d2), ok = perFune && tiro >= perFune.min && tiro <= perFune.max;
    q('tiro').textContent = `${it(tiro)} kg`; q('modello').textContent = ok ? perFune.n : 'Da valutare';
    q('perche').textContent = ok ? `${perFune.n} lavora con funi da ${perFune.d1} a ${perFune.d2} mm e tiri da ${it(perFune.min)} a ${it(perFune.max)} kg.` : perFune ? `Per una fune da ${d} mm ci sarebbe ${perFune.n}, ma lavora tra ${it(perFune.min)} e ${it(perFune.max)} kg. Sentiamoci: può cambiare il numero di tratti.` : `Con una fune da ${d} mm non c'è un modello di serie tra quelli elencati. Chiamateci.`;
    el.querySelectorAll<HTMLElement>('[data-m]').forEach((x) => x.classList.toggle('su', !!ok && x.dataset.m === perFune.n));
    a.href = `${dove}?lavoro=${encodeURIComponent('Limitatori di carico Danfos')}&messaggio=${encodeURIComponent(`Cerco un limitatore di carico.\nPortata della gru: ${it(p)} kg\nTratti di fune: ${t}\nDiametro della fune: ${d} mm\nMontaggio su fune ${tipo}\nModello indicato dal sito: ${ok ? perFune.n : 'da valutare'}\nTipo di gru: `)}`;
  };
  f.addEventListener('submit', (e) => e.preventDefault()); f.addEventListener('input', conta);
  f.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.type === 'number') i.value = String(num(i.name)); conta(); });
  conta();
}
