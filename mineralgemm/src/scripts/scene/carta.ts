// Carta delle provenienze: scegliendo un paese si vedono le pietre che arrivano da lì.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const B = [...el.querySelectorAll<HTMLButtonElement>('[data-paese]')], P = [...el.querySelectorAll<SVGGElement>('[data-punto]')], V = [...el.querySelectorAll<HTMLElement>('[data-gruppo]')], mosso = document.documentElement.classList.contains('mosso');
  function scegli(n: string) { B.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.paese === n))); P.forEach((p) => p.classList.toggle('su', p.dataset.punto === n)); V.forEach((v) => { v.hidden = v.dataset.gruppo !== n; if (!v.hidden) { v.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); if (mosso) gsap.fromTo(v.querySelectorAll('.sch'), { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: .5, stagger: .05, ease: 'power3.out', clearProps: 'all' }); } }); }
  B.forEach((b) => b.addEventListener('click', () => scegli(b.dataset.paese!))); P.forEach((p) => p.addEventListener('click', () => scegli(p.dataset.punto!)));
}
