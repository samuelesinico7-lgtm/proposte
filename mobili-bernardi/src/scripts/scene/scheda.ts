import { aggiungi, ce, togli } from '../lista';
export default function (el: HTMLElement) {
  const g = el.querySelector<HTMLButtonElement>('[data-grande]')!, im = g.querySelector('img')!, m = [...el.querySelectorAll<HTMLButtonElement>('[data-i]')], b = el.querySelector<HTMLButtonElement>('[data-lista]')!, d = document.querySelector<HTMLDialogElement>('[data-lente]')!, id = b.dataset.s!;
  m.forEach((x) => x.addEventListener('click', () => { m.forEach((y) => y.setAttribute('aria-pressed', String(y === x))); const n = x.querySelector('img')!; const cambia = () => { im.src = n.src; im.width = n.width; im.height = n.height; im.animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' }); }; const p = new Image(); p.onload = cambia; p.src = n.src; }));
  g.addEventListener('click', () => { d.querySelector('img')!.src = im.src; d.showModal(); }); d.addEventListener('click', () => d.close());
  const t = () => { b.textContent = ce(id) ? 'Nel preventivo: togli' : 'Aggiungi al preventivo'; }; t(); b.addEventListener('click', () => { ce(id) ? togli(id) : aggiungi({ k: b.dataset.k!, t: b.dataset.t!, s: id }); t(); });
}
