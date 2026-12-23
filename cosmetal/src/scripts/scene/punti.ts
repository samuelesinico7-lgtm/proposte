// I punti sulla casa: uno per volta apre la sua scheda.
export default function (el: HTMLElement) {
  const P = [...el.querySelectorAll<HTMLElement>('.punto')];
  const apri = (x?: HTMLElement) => P.forEach((p) => { const s = p === x && !p.classList.contains('su'); p.classList.toggle('su', s); p.querySelector('button')!.setAttribute('aria-expanded', String(s)); });
  P.forEach((p) => p.querySelector('button')!.addEventListener('click', () => apri(p)));
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.punto')) apri(); });
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') apri(); });
}
