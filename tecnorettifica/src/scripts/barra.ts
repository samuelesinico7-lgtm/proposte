// Barra in alto e menu del telefono.
const b = document.querySelector<HTMLElement>('[data-barra]')!;
const m = document.querySelector<HTMLElement>('[data-menu]')!;
const a = b.querySelector<HTMLButtonElement>('[data-apri]')!;
const resto = [document.querySelector('main')!, document.querySelector('footer')!];

const apri = (s: boolean) => {
  m.classList.toggle('su', s);
  m.inert = !s;
  resto.forEach((r) => (r.inert = s));
  a.setAttribute('aria-expanded', String(s));
  document.documentElement.style.overflow = s ? 'hidden' : '';
};
const giu = () => b.classList.toggle('giu', scrollY > 40);

addEventListener('scroll', giu, { passive: true });
giu();
a.addEventListener('click', () => apri(!m.classList.contains('su')));
m.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) apri(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.classList.contains('su')) { apri(false); a.focus(); } });
matchMedia('(min-width: 1101px)').addEventListener('change', (e) => e.matches && apri(false));
export {};
