// Filtri del catalogo: le schede si spostano al nuovo posto. I filtri restano nell'indirizzo, così si possono condividere.
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(Flip);
export default function (el: HTMLElement) {
  const S = [...el.querySelectorAll<HTMLElement>('.sch')], F = el.querySelector<HTMLFormElement>('form')!, G = el.querySelector<HTMLElement>('[data-griglia]')!, quante = el.querySelector('[data-quante]')!, vuoto = el.querySelector<HTMLElement>('[data-vuoto]')!, pul = el.querySelector<HTMLElement>('[data-pulisci]')!;
  const q = new URLSearchParams(location.search); for (const k of ['c', 'o', 'p', 'col', 'ordine']) { const v = q.get(k), c = F.elements.namedItem(k); if (v && c) (c as HTMLSelectElement).value = v; }
  const orig = [...S], mosso = document.documentElement.classList.contains('mosso');
  // Una pagina alla volta: sul telefono 303 schede di fila sarebbero oltre sessanta schermate.
  const PASSO = matchMedia('(max-width: 860px)').matches ? 24 : 48, altre = el.querySelector<HTMLButtonElement>('[data-altre]')!; let lim = PASSO;
  function fai(anima = true) {
    const d = new FormData(F), v = (k: string) => String(d.get(k) ?? ''), [a, b] = (v('p') || '0-99999').split('-').map(Number), t = v('t').trim().toLowerCase();
    const si = (s: HTMLElement) => (!v('c') || s.dataset.c === v('c')) && (!v('o') || s.dataset.o === v('o')) && (!v('col') || s.dataset.col === v('col')) && +s.dataset.p! >= a && +s.dataset.p! <= b && (!t || s.textContent!.toLowerCase().includes(t));
    const vic = S.filter((s) => { const r = s.getBoundingClientRect(); return !s.hidden && r.bottom > -200 && r.top < innerHeight + 200; }), st = anima && mosso ? Flip.getState(vic) : null;
    const ord = v('ordine'), seq = ord ? [...orig].sort((x, y) => (ord === 'su' ? 1 : -1) * (+x.dataset.p! - +y.dataset.p!)) : orig; const ok = seq.filter(si), n = ok.length, vis = new Set(ok.slice(0, lim)); S.forEach((s) => { s.hidden = !vis.has(s); }); G.append(...seq); altre.hidden = n <= lim; altre.textContent = `Mostra altri ${Math.min(PASSO, n - lim)} pezzi`;
    quante.textContent = n === 1 ? '1 pezzo' : `${n} pezzi`; vuoto.hidden = n > 0; const u = new URLSearchParams(); for (const k of ['c', 'o', 'p', 'col', 'ordine']) if (v(k)) u.set(k, v(k)); pul.hidden = ![...u].length && !t;
    history.replaceState(null, '', location.pathname + (String(u) ? '?' + u : '') + location.hash);
    if (st) { gsap.killTweensOf(S); Flip.from(st, { duration: .55, ease: 'power3.inOut', onEnter: (e) => gsap.fromTo(e, { opacity: 0, scale: .85 }, { opacity: 1, scale: 1, duration: .4, clearProps: 'all' }), onComplete: () => { gsap.set(S, { clearProps: 'transform,opacity' }); ScrollTrigger.refresh(); } }); } else ScrollTrigger.refresh();
  }
  F.addEventListener('submit', (e) => e.preventDefault()); let tm = 0; F.addEventListener('input', (e) => { clearTimeout(tm); lim = PASSO; tm = window.setTimeout(fai, (e.target as HTMLElement).tagName === 'INPUT' && (e.target as HTMLInputElement).type === 'search' ? 220 : 0); });
  pul.addEventListener('click', () => { F.reset(); lim = PASSO; fai(); });
  altre.addEventListener('click', () => { const primo = lim; lim += PASSO; fai(false); const v = [...G.querySelectorAll<HTMLElement>('.sch')].filter((s) => !s.hidden)[primo]; v?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true }); }); fai(false);
}
