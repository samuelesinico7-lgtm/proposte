// Selettore: Kv = Q / √Δp, con Q in m³/h e Δp in bar. Mostra i modelli con Kvs pari o superiore, dal più vicino.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, L = [...el.querySelectorAll<HTMLElement>('li')], g = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!, por = g<HTMLInputElement>('#por'), per = g<HTMLInputElement>('#per'), n = (v: number, d = 1) => v.toLocaleString('it-IT', { maximumFractionDigits: d, useGrouping: 'always' } as unknown as Intl.NumberFormatOptions), base = g<HTMLAnchorElement>('[data-chiedi]').getAttribute('href')!, stato = { v: 0 };
  const agg = () => {
    const D = new FormData(f), uso = String(D.get('uso')), zona = uso === 'zona', vie = zona ? String(D.get('vie')) : '3', q = +por.value / 1000, dp = +per.value, kv = q / Math.sqrt(dp / 100); g('[data-vie]').hidden = !zona;
    g('[data-por]').textContent = `${n(+por.value, 0)} l/h`; g('[data-per]').textContent = `${dp} kPa`; gsap.to(stato, { v: kv, duration: .35, overwrite: true, onUpdate: () => { g('[data-kv]').textContent = n(stato.v); } });
    let c = 0; L.forEach((l) => { const k = +l.dataset.kvs!, si = l.dataset.uso === uso && l.dataset.v === vie && k >= kv; l.hidden = !si; if (!si) return; c++; const r = (q / k) ** 2 * 100; l.querySelector('[data-dp]')!.textContent = `Con la vostra portata perde ${n(r)} kPa`; l.querySelector<HTMLAnchorElement>('[data-chiedi]')!.href = `${base}?messaggio=${encodeURIComponent(`Vorrei un preventivo per ${l.dataset.nome}, portata ${n(+por.value, 0)} l/h.\n`)}`; });
    g('[data-quante]').textContent = c === 1 ? '1 modello basta' : `${c} modelli bastano, dal più vicino`; g('[data-quante]').hidden = !c; g('[data-niente]').hidden = c > 0; ScrollTrigger.refresh();
  };
  f.addEventListener('input', agg); f.addEventListener('submit', (e) => e.preventDefault()); agg();
}
