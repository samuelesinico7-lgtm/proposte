// Filtra gli articoli in base al carico per ruota, al pavimento e al freno; il codice scelto passa al modulo.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, L = [...el.querySelectorAll<HTMLElement>('li')], g = (s: string) => el.querySelector<HTMLElement>(s)!;
  const agg = () => {
    const D = new FormData(f), peso = Number(el.querySelector<HTMLInputElement>('#peso')!.value), n = Number(D.get('n')), kg = Math.ceil(peso / (n - 1)), uso = D.get('uso'), pav = D.get('pav'), fr = D.get('freno'); let c = 0;
    g('[data-peso]').textContent = `${peso} kg`; g('[data-kg]').textContent = String(kg);
    L.forEach((l) => { const si = l.dataset.uso === uso && Number(l.dataset.kg) >= kg && (!pav || l.dataset.pav === pav) && (!fr || l.dataset.freno === '1'); l.hidden = !si; if (si) { c++; l.querySelector('a')!.href = `${el.dataset.contatti}?messaggio=${encodeURIComponent(`Mi interessa: ${l.dataset.nome}. Peso totale ${peso} kg su ${n} ruote.\n`)}`; } });
    g('[data-esito]').textContent = c === 1 ? '1 articolo adatto' : `${c} articoli adatti, dal più leggero`; g('[data-esito]').hidden = !c; g('[data-nulla]').hidden = c > 0; ScrollTrigger.refresh();
  };
  f.addEventListener('input', agg); f.addEventListener('submit', (e) => e.preventDefault()); agg();
}
