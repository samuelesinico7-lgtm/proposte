// Il cliente disegna un pannello: motivo, misure, colore. Il disegno è in scala con una persona accanto.
import { forme, traccia, type Motivo } from '../tracciati';

const LIM = { l: [80, 600], h: [80, 220] } as const;
const NOMI: Record<string, string> = { scorrevole: 'Cancello scorrevole', battente: 'Cancello a due ante', recinzione: 'Pannello per recinzione', ringhiera: 'Ringhiera' };
const VIA: Record<string, [number, number]> = { scorrevole: [400, 180], battente: [320, 180], recinzione: [200, 120], ringhiera: [250, 100] };

export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, g = el.querySelector('[data-pannello]')!, svg = el.querySelector('svg')!, L = f.querySelector<HTMLInputElement>('#d-l')!, H = f.querySelector<HTMLInputElement>('#d-h')!, nota = el.querySelector('[data-nota]')!, frase = el.querySelector('[data-frase]')!, manda = el.querySelector<HTMLAnchorElement>('[data-manda]')!, dove = manda.getAttribute('href')!;
  const val = (n: string) => (f.elements.namedItem(n) as RadioNodeList).value;
  const disegna = () => {
    const l = Number(L.value), h = Number(H.value), t = val('tipo'), ante = t === 'scorrevole' || t === 'recinzione' ? Math.max(1, Math.round(l / 220)) : t === 'battente' ? 2 : Math.max(1, Math.round(l / 125)), w = l / ante, z = t === 'recinzione' ? 40 : t === 'ringhiera' ? 0 : 5, c = f.querySelector<HTMLInputElement>('input[name=colore]:checked')!, m = val('motivo') as Motivo, grana = Number(val('grana'));
    // Inquadratura: la persona, il pannello e le quote stanno sempre dentro.
    const tot = Math.max(l + 185, 340), alto = Math.max(h + z, 175) + 34; svg.setAttribute('viewBox', `${-l / 2 - 105 - (tot - l - 185) / 2} ${-alto} ${tot} ${alto + 40}`);
    let s = '';
    if (z === 40) s += `<rect x="${-l / 2}" y="-38" width="${l}" height="38" fill="#cfcbc4"/>`;
    if (t === 'scorrevole' || t === 'battente') for (const x of [-l / 2 - 22, l / 2 + 2]) s += `<rect x="${x}" y="${-h - 18}" width="20" height="${h + 18}" fill="#cfcbc4"/>`;
    for (let i = 0; i < ante; i++) {
      const x = -l / 2 + i * w + 1, W = w - 2, b = 5, n = Math.max(1, Math.round(((W - 2 * b) / (h - 2 * b)) * grana)), r = grana, a = (W - 2 * b) / n / 100, k = (h - 2 * b) / r / 100;
      let d = `M${x} ${-z - h}h${W}v${h}h${-W}Z`;
      for (let u = 0; u < n; u++) for (let v = 0; v < r; v++) for (const p of forme(m)) d += traccia(p, a, k, x + b + u * a * 100, -z - h + b + v * k * 100);
      s += `<path d="${d}" fill-rule="evenodd" fill="${c.dataset.c}"/><path d="M${x} ${-z - h}h${W}v${h}h${-W}Z" fill="none" stroke="rgb(0 0 0 / .35)" stroke-width="1"/>`;
    }
    if (t === 'ringhiera') s += `<rect x="${-l / 2 - 2}" y="${-h - 4}" width="${l + 4}" height="5" fill="${c.dataset.c}"/>`;
    s += `<path d="M${-l / 2} 14H${l / 2}M${-l / 2} 9v10M${l / 2} 9v10M${l / 2 + 34} ${-z - h}V${-z}M${l / 2 + 29} ${-z - h}h10M${l / 2 + 29} ${-z}h10" class="q"/><text x="0" y="32" text-anchor="middle">${l} cm</text><text x="${l / 2 + 34}" y="${-z - h - 20}" text-anchor="middle">${h} cm</text>`;
    g.innerHTML = s; el.querySelector('[data-uomo]')!.setAttribute('transform', `translate(${-l / 2 - 62} 0)`);
    const q = `${NOMI[t]}, motivo ${val('motivo')}, ${l} × ${h} cm, ${c.dataset.n!.toLowerCase()}`; frase.textContent = q; manda.href = `${dove}?lavoro=${encodeURIComponent(t === 'ringhiera' ? 'Ringhiera o inferriata' : 'Cancello o recinzione')}&messaggio=${encodeURIComponent(`Vorrei un preventivo per: ${q}.\n${t === 'scorrevole' || t === 'battente' ? 'Con motore: \n' : ''}Comune: `)}`;
  };
  const limita = (i: HTMLInputElement, [a, z]: readonly [number, number], n: string) => { const v = Number(i.value) || a, k = Math.min(z, Math.max(a, v)); nota.textContent = k !== v ? `${n}: il disegno va da ${a} a ${z} cm. Per altre misure scriveteci.` : ''; i.value = String(Math.round(k)); };
  f.addEventListener('submit', (e) => e.preventDefault());
  f.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.name === 'tipo') { [L.value, H.value] = VIA[i.value].map(String); nota.textContent = ''; } if (i === L) limita(L, LIM.l, 'Larghezza'); if (i === H) limita(H, LIM.h, 'Altezza'); disegna(); });
  el.querySelectorAll<HTMLButtonElement>('[data-piu]').forEach((x) => x.addEventListener('click', () => { const k = x.dataset.di as 'l' | 'h', i = k === 'l' ? L : H; i.value = String(Math.min(LIM[k][1], Math.max(LIM[k][0], Number(i.value) + Number(x.dataset.piu)))); nota.textContent = ''; disegna(); }));
  const notte = el.querySelector<HTMLButtonElement>('[data-notte]')!; notte.addEventListener('click', () => { const v = el.classList.toggle('sera'); notte.textContent = v ? 'Vedi di giorno' : 'Vedi di sera'; });
  const q = new URLSearchParams(location.search).get('tipo'), r = q && f.querySelector<HTMLInputElement>(`input[value="${CSS.escape(q)}"]`); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  disegna();
}
