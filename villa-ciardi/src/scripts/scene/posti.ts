// Tre posti dove sedersi: la fotografia nuova si apre a cerchio dal nome toccato.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const b = [...el.querySelectorAll<HTMLButtonElement>('[data-posto]')], f = [...el.querySelectorAll<HTMLElement>('[data-vista]')], t = [...el.querySelectorAll<HTMLElement>('[data-testo]')], box = f[0].parentElement!; let z = 1, ora = 0;
  const vai = (i: number) => { if (i === ora) return; ora = i; const r = b[i].getBoundingClientRect(), q = box.getBoundingClientRect(), x = r.left + r.width / 2 - q.left, y = Math.max(0, Math.min(q.height, r.top + r.height / 2 - q.top)), d = f[i]; d.style.zIndex = String(++z); d.style.visibility = 'visible'; b.forEach((e, k) => e.setAttribute('aria-pressed', String(k === i))); t.forEach((e, k) => (e.hidden = k !== i)); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(d, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(q.width, q.height)}px at ${x}px ${y}px)`, duration: 1.3, ease: 'power3.inOut' }); };
  b.forEach((e, i) => e.addEventListener('click', () => vai(i)));
}
