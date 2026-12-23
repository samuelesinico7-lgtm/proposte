// Il cliente sceglie tipo, misure e finitura: il disegno si aggiorna in scala e prepara la richiesta.
import gsap from 'gsap';

const NS = 'http://www.w3.org/2000/svg';
type Tipo = 'finestra' | 'portafinestra' | 'scuri' | 'porta';
const LIM: Record<Tipo, { l: [number, number]; h: [number, number]; via: [number, number]; ante: number }> = {
  finestra: { l: [40, 240], h: [40, 200], via: [120, 150], ante: 2 },
  portafinestra: { l: [60, 280], h: [190, 270], via: [140, 230], ante: 2 },
  scuri: { l: [50, 280], h: [50, 270], via: [120, 155], ante: 2 },
  porta: { l: [55, 160], h: [180, 240], via: [80, 210], ante: 1 },
};
const NOMI: Record<Tipo, string> = { finestra: 'Finestra', portafinestra: 'Portafinestra', scuri: 'Scuri in legno', porta: 'Porta interna' };

export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, g = el.querySelector<SVGGElement>('[data-pezzo]')!, svg = el.querySelector('svg')!, L = f.querySelector<HTMLInputElement>('#c-l')!, H = f.querySelector<HTMLInputElement>('#c-h')!, frase = el.querySelector('[data-frase]')!, manda = el.querySelector<HTMLAnchorElement>('[data-manda]')!, b = el.querySelector<HTMLButtonElement>('[data-ante]')!, nota = el.querySelector('[data-nota]')!, dove = manda.getAttribute('href')!;
  const s = { l: 120, h: 150, a: 0 };
  let tipo: Tipo = 'finestra', aperto = false;
  const val = (n: string) => (f.elements.namedItem(n) as RadioNodeList).value;
  const nodo = (t: string, a: Record<string, string | number>) => { const x = document.createElementNS(NS, t); for (const k in a) x.setAttribute(k, String(a[k])); return x; };

  const disegna = () => {
    const { l, h, a } = s, n = Number(val('ante')), tinta = `url(#t-${val('colore')})`, mat = val('materiale'), aPavimento = tipo === 'porta' || tipo === 'portafinestra', y1 = aPavimento ? 0 : 230 - h > 85 ? 230 - h : Math.max(20, 150 - h / 2);
    g.replaceChildren();
    // coordinate: centimetri, y verso il basso, pavimento a 0
    const P = nodo('g', { transform: `translate(0 ${-y1})` }); g.append(P);
    const ret = (x: number, y: number, w: number, k: number, fill: string, extra = {}) => { const r = nodo('rect', { x, y, width: Math.max(0, w), height: Math.max(0, k), fill, ...extra }); P.append(r); return r; };
    if (tipo !== 'porta') ret(-l / 2 - 11, -h - 13, l + 22, h + 13, '#f4f4f0');
    if (!aPavimento) ret(-l / 2 - 18, 0, l + 36, 7, '#f4f4f0');
    if (tipo === 'porta') ret(-l / 2 - 8, -h - 8, l + 16, h + 8, tinta);
    ret(-l / 2, -h, l, h, tipo === 'scuri' ? '#23352c' : tipo === 'porta' ? '#efe3cf' : '#bcd6df');
    const an = l / n, chiuso = 1 - a * 0.74;
    if (tipo === 'scuri') { ret(-l / 2 + 4, -h + 4, l - 8, h - 8, '#cfe2e8'); ret(-1.5, -h, 3, h, '#fff'); }
    for (let i = 0; i < n; i++) {
      const sin = n === 1 || i === 0, c = nodo('g', {}), hx = sin ? -l / 2 : l / 2, d = sin ? 1 : -1;
      c.setAttribute('transform', tipo === 'scuri' ? `translate(${hx} 0) scale(${d * (1 - 2 * a)} 1)` : `translate(${hx} 0) scale(${d * chiuso} 1) skewY(${a * 7})`);
      const q = (x: number, y: number, w: number, k: number, fill: string, e = {}) => c.append(nodo('rect', { x, y, width: Math.max(0, w), height: Math.max(0, k), fill, ...e }));
      if (tipo === 'scuri' || tipo === 'porta') {
        q(0, -h, an, h, tinta); const nd = Math.max(2, Math.round(an / (tipo === 'scuri' ? 13 : 17)));
        for (let k = 1; k < nd; k++) q((an / nd) * k - 0.4, -h, 0.8, h, 'rgb(0 0 0 / .32)');
        if (tipo === 'scuri') for (const y of [0.16, 0.84]) q(0, -h * y - 2, an * 0.72, 4, a > 0.5 ? tinta : '#23282a', a > 0.5 ? { stroke: 'rgb(0 0 0 / .35)', 'stroke-width': 0.8 } : {});
        if (tipo === 'porta') q(an - 13, -103, 11, 2.4, '#8c9194');
      } else {
        const m = 9, z = tipo === 'portafinestra' ? 13 : 9;
        c.append(nodo('path', { d: `M0 ${-h}H${an}V0H0Z M${m} ${-h + m}V${-z}H${an - m}V${-h + m}Z`, fill: tinta, 'fill-rule': 'evenodd' }), nodo('path', { d: `M${m} ${-h + m}V${-z}H${an - m}V${-h + m}Z`, fill: '#dcebf0', 'fill-opacity': 0.55, stroke: 'rgb(0 0 0 / .4)', 'stroke-width': 1 }), nodo('path', { d: `M${m + 4} ${-h * 0.45}L${an * 0.55} ${-h + m + 5}`, stroke: '#fff', 'stroke-width': 2, 'stroke-opacity': 0.7 }));
        if (sin || n === 1) q(an - 6, -h * 0.5 - 7, 2.6, 14, '#6f7678');
        if (mat === 'legno-alluminio') c.append(nodo('path', { d: `M0 ${-h}H${an}V0H0Z M2.4 ${-h + 2.4}V-2.4H${an - 2.4}V${-h + 2.4}Z`, fill: '#4b5255', 'fill-rule': 'evenodd' }));
      }
      c.append(nodo('rect', { x: 0, y: -h, width: an, height: h, fill: 'none', stroke: 'rgb(0 0 0 / .45)', 'stroke-width': 0.8 }));
      P.append(c);
    }
    // quote
    const Q = nodo('g', { class: 'quote' }); g.append(Q);
    const xq = l / 2 + (tipo === 'scuri' ? Math.max(24, a * an + 14) : 26), yq = -y1 + (aPavimento ? 16 : 24);
    Q.append(nodo('path', { d: `M${-l / 2} ${yq}H${l / 2}M${-l / 2} ${yq - 5}v10M${l / 2} ${yq - 5}v10M${xq} ${-y1 - h}V${-y1}M${xq - 5} ${-y1 - h}h10M${xq - 5} ${-y1}h10` }));
    const t1 = nodo('text', { x: 0, y: yq + 17, 'text-anchor': 'middle' }), t2 = nodo('text', { x: xq + 8, y: -y1 - h / 2 + 5 }); t1.textContent = `${Math.round(l)} cm`; t2.textContent = `${Math.round(h)} cm`; Q.append(t1, t2);
  };

  const testo = () => {
    const l = Math.round(Number(L.value)), h = Math.round(Number(H.value)), n = Number(val('ante')), c = el.querySelector<HTMLInputElement>('input[name=colore]:checked')!.dataset.n!, m = tipo === 'finestra' || tipo === 'portafinestra' ? (val('materiale') === 'legno' ? ' in legno' : ' in legno-alluminio') : '';
    const t = `${NOMI[tipo]}${m}, ${n === 1 ? 'un\'anta' : 'due ante'}, ${l} × ${h} cm, ${c.toLowerCase()}`; frase.textContent = t; manda.href = `${dove}?messaggio=${encodeURIComponent(`Vorrei un preventivo per: ${t}.\nPezzi uguali: 1\nLuogo dei lavori: `)}`;
  };
  const muovi = () => { gsap.to(s, { l: Number(L.value), h: Number(H.value), duration: 0.5, ease: 'power2.out', overwrite: 'auto', onUpdate: disegna }); testo(); };
  const limita = (i: HTMLInputElement, [a, z]: [number, number], nome: string) => { const v = Number(i.value); if (!v || v < a || v > z) { i.value = String(Math.min(z, Math.max(a, v || a))); nota.textContent = `${nome}: qui il disegno va da ${a} a ${z} cm. Per misure diverse scriveteci.`; } else nota.textContent = ''; };
  const apri = (v: boolean) => { aperto = v; b.textContent = v ? 'Chiudi' : 'Apri'; gsap.to(s, { a: v ? 1 : 0, duration: 0.9, ease: 'power2.inOut', onUpdate: disegna }); };
  f.addEventListener('submit', (e) => e.preventDefault());
  f.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement;
    if (i.name === 'tipo') { tipo = i.value as Tipo; const k = LIM[tipo]; L.value = String(k.via[0]); H.value = String(k.via[1]); (f.elements.namedItem('ante') as RadioNodeList).value = String(k.ante); f.dataset.tipo = tipo; nota.textContent = ''; if (aperto) apri(false); }
    if (i === L) limita(L, LIM[tipo].l, 'Larghezza'); if (i === H) limita(H, LIM[tipo].h, 'Altezza');
    muovi(); disegna();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-piu]').forEach((x) => x.addEventListener('click', () => { const i = x.dataset.di === 'l' ? L : H, k = LIM[tipo][x.dataset.di as 'l' | 'h']; i.value = String(Math.min(k[1], Math.max(k[0], Number(i.value) + Number(x.dataset.piu)))); muovi(); }));
  b.addEventListener('click', () => apri(!aperto));
  const q = new URLSearchParams(location.search).get('tipo'); if (q && q in LIM) { const r = f.querySelector<HTMLInputElement>(`input[value=${q}]`)!; r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  disegna(); testo(); svg.classList.add('pronto');
}
