// Sposta la cornice luminosa sulla zona scelta del quadro.
export default function (el: HTMLElement) {
  const l = el.querySelector<HTMLElement>('.luce')!, B = [...el.querySelectorAll<HTMLButtonElement>('[data-z]')];
  const vai = (b: HTMLButtonElement) => { b.dataset.z!.split(',').forEach((v, i) => l.style.setProperty(['--x', '--y', '--w', '--h'][i], v + '%')); B.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); };
  B.forEach((b) => { b.addEventListener('click', () => vai(b)); if (matchMedia('(hover: hover)').matches) b.addEventListener('pointerenter', () => vai(b)); });
}
