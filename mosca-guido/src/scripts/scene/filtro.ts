// Catalogo: filtri combinabili, ricerca facoltativa, elenco degli articoli scelti che passa già scritto alla pagina dei contatti.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const A = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)], R = A('[data-r]'), B = A<HTMLButtonElement>('button[data-g]'), cerca = el.querySelector<HTMLInputElement>('[data-q]'), S = new Set<HTMLElement>(), stato: Record<string, string> = {}, q = new URLSearchParams(location.search), K = 'scelti:' + el.dataset.chiave;
  const piatto = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  B.forEach((b) => { const g = b.dataset.g!; stato[g] ??= ''; if (q.get(g) === b.dataset.v && b.dataset.v) stato[g] = b.dataset.v!; });
  const mostra = () => { let n = 0; const w = piatto(cerca?.value || '').split(/\s+/).filter(Boolean); R.forEach((r) => { const t = piatto(r.textContent || ''), si = Object.entries(stato).every(([g, v]) => !v || (r.getAttribute('data-' + g) || '').split(' ').includes(v)) && w.every((y) => t.includes(y)); r.hidden = !si; if (si) n++; }); B.forEach((b) => b.setAttribute('aria-pressed', String(stato[b.dataset.g!] === b.dataset.v))); const e = el.querySelector('[data-esito]'); if (e) e.textContent = n === 1 ? el.dataset.uno! : `${n} ${el.dataset.tanti}`; const z = el.querySelector<HTMLElement>('[data-nulla]'); if (z) z.hidden = n > 0; ScrollTrigger.refresh(); };
  B.forEach((b) => b.addEventListener('click', () => { stato[b.dataset.g!] = b.dataset.v!; mostra(); })); cerca?.addEventListener('input', mostra);
  const sc = el.querySelector<HTMLElement>('[data-lista]');
  if (sc) {
    const lista = () => { sc.hidden = !S.size; sc.querySelector('[data-quanti]')!.textContent = S.size === 1 ? sc.dataset.uno! : `${S.size} ${sc.dataset.tanti}`; sc.querySelector<HTMLAnchorElement>('[data-invia]')!.href = `${el.dataset.contatti}?messaggio=${encodeURIComponent(sc.dataset.frase + '\n' + [...S].map((r) => '- ' + r.dataset.nome).join('\n') + '\n')}`; try { localStorage.setItem(K, JSON.stringify([...S].map((r) => r.dataset.nome))); } catch { /* memoria non disponibile */ } };
    const segna = (r: HTMLElement, si: boolean) => { si ? S.add(r) : S.delete(r); const b = r.querySelector<HTMLButtonElement>('[data-piu]')!; b.setAttribute('aria-pressed', String(si)); b.querySelector('b')!.textContent = si ? b.dataset.si! : b.dataset.no!; };
    R.forEach((r) => r.querySelector('[data-piu]')?.addEventListener('click', () => { segna(r, !S.has(r)); lista(); })); sc.querySelector('[data-svuota]')!.addEventListener('click', () => { [...S].forEach((r) => segna(r, false)); lista(); });
    try { const p = JSON.parse(localStorage.getItem(K) || '[]') as string[]; R.forEach((r) => p.includes(r.dataset.nome!) && r.querySelector('[data-piu]') && segna(r, true)); } catch { /* memoria non disponibile */ } lista();
  }
  mostra();
}
