// Calendario: si filtra per età e disciplina. Sul telefono si guarda un giorno alla volta.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const A = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)], B = A<HTMLButtonElement>('button[data-g]'), R = A('[data-r]'), G = A('[data-col]'), T = A<HTMLButtonElement>('button[data-t]'), conta = el.querySelector('[data-conta-ore]')!, q = new URLSearchParams(location.search), st: Record<string, string> = { eta: '', gruppo: '' };
  B.forEach((b) => { if (q.get(b.dataset.g!) === b.dataset.v) st[b.dataset.g!] = b.dataset.v!; });
  let giorno = Math.min(5, (new Date().getDay() + 6) % 7); if (new Date().getDay() === 0) giorno = 0;
  const mostra = () => { let n = 0; R.forEach((r) => { const si = (!st.eta || r.dataset.eta!.split(' ').includes(st.eta)) && (!st.gruppo || r.dataset.gruppo === st.gruppo); r.hidden = !si; if (si) n++; }); B.forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.g!] === b.dataset.v)));
    G.forEach((g, i) => { g.classList.toggle('qui', i === giorno); g.querySelector<HTMLElement>('[data-vuoto]')!.hidden = [...g.querySelectorAll<HTMLElement>('[data-r]')].some((r) => !r.hidden); }); T.forEach((t, i) => t.setAttribute('aria-pressed', String(i === giorno))); conta.textContent = n === 1 ? '1 lezione a settimana' : `${n} lezioni a settimana`; ScrollTrigger.refresh(); };
  B.forEach((b) => b.addEventListener('click', () => { st[b.dataset.g!] = b.dataset.v!; mostra(); })); T.forEach((t, i) => t.addEventListener('click', () => { giorno = i; mostra(); })); mostra();
}
