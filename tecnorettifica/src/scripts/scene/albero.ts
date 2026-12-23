// Ridisegna l'albero di trasmissione mentre si scrivono le misure e prepara la richiesta.
import gsap from 'gsap';

const CY = 175;

export default function (el: HTMLElement) {
  const g = el.querySelector<SVGGElement>('[data-disegno]')!, f = el.querySelector<HTMLFormElement>('[data-form]')!, esito = el.querySelector<HTMLElement>('[data-esito]')!, manda = el.querySelector<HTMLAnchorElement>('[data-manda]')!;
  const base = manda.getAttribute('href')!, v = { l: 1200, t: 90, f: 150 }, limiti = { l: [200, 6000], t: [30, 250], f: [50, 400] } as const;
  const svg = el.querySelector('svg')!, stretto = matchMedia('(max-width: 700px)');
  const leggi = () => Object.fromEntries((['l', 't', 'f'] as const).map((k) => [k, Math.min(limiti[k][1], Math.max(limiti[k][0], Number((f.elements.namedItem(k) as HTMLInputElement).value) || limiti[k][0]))])) as typeof v;

  const disegna = () => {
    // La lunghezza è compressa: un albero di sei metri deve stare nello stesso foglio di uno di mezzo metro.
    const [da, a] = stretto.matches ? [440, 600] : [460, 1080], w = da + (a - da) * Math.min(1, Math.sqrt((v.l - 200) / 5800)), F = 52 + v.f * 0.52, T = Math.min(F - 22, 24 + v.t * 0.52), x0 = 600 - w / 2, x1 = 600 + w / 2;
    const testa = (x: number, s: number) => `<path class="p" d="M${x} ${CY - F / 2 - 14}h${s * 18}v${F + 28}h${-s * 18}Z"/><path class="p" d="M${x + s * 18} ${CY - F * 0.34}L${x + s * 74} ${CY - 30}V${CY + 30}L${x + s * 18} ${CY + F * 0.34}Z"/><path class="p" d="M${x + s * 132} ${CY - T / 2}L${x + s * 78} ${CY - F * 0.4}H${x + s * 52}V${CY + F * 0.4}H${x + s * 78}L${x + s * 132} ${CY + T / 2}Z"/><circle class="cr" cx="${x + s * 65}" cy="${CY}" r="17"/>`;
    const quota = (xa: number, xb: number, y: number, t: string) => `<path class="q" d="M${xa} ${CY + F / 2 + 22}V${y + 12}M${xb} ${CY + F / 2 + 22}V${y + 12}M${xa} ${y}H${xb}M${xa + 12} ${y - 7}L${xa} ${y}l12 7M${xb - 12} ${y - 7}L${xb} ${y}l-12 7"/><text x="${(xa + xb) / 2}" y="${y + 40}" text-anchor="middle">${t}</text>`;
    g.innerHTML = `<path class="asse" d="M${x0 - 40} ${CY}H${x1 + 40}"/><path class="p tubo" d="M${x0 + 130} ${CY - T / 2}H${x1 - 130}V${CY + T / 2}H${x0 + 130}Z"/>${testa(x0, 1)}${testa(x1, -1)}`
      + quota(x0, x1, CY + 172, `A ${Math.round(v.l).toLocaleString('it-IT')} mm`)
      + `<path class="q" d="M600 ${CY - T / 2}V${CY - 118}"/><text x="614" y="${CY - 104}">B ${Math.round(v.t)} mm</text><path class="q" d="M${x0 + 9} ${CY - F / 2 - 14}V${CY - 150}"/><text x="${x0 + 22}" y="${CY - 136}">C ${Math.round(v.f)} mm</text>`;
  };
  const scrivi = () => {
    const d = leggi(), n = (f.elements.namedItem('n') as HTMLSelectElement).value, testo = `Albero di trasmissione, lunghezza ${d.l} mm, tubo ${d.t} mm, flangia ${d.f} mm con ${n} fori.`;
    esito.textContent = d.f <= d.t ? 'Controllate: di solito la flangia è più larga del tubo.' : testo;
    manda.href = `${base}?${new URLSearchParams({ lavoro: 'Albero di trasmissione', messaggio: testo + ' ' })}`;
    return d;
  };
  const cambia = () => { const d = scrivi(); gsap.to(v, { ...d, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.7, ease: 'power3.out', overwrite: true, onUpdate: disegna, onComplete: disegna }); };
  f.addEventListener('input', cambia);
  f.addEventListener('submit', (e) => { e.preventDefault(); location.href = manda.href; });
  const foglio = () => { svg.setAttribute('viewBox', stretto.matches ? '260 0 680 420' : '0 0 1200 420'); disegna(); };
  stretto.addEventListener('change', foglio);
  scrivi(); foglio();
}
