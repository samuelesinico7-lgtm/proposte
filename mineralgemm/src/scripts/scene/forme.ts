// La stessa pietra in forme diverse.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const B = [...el.querySelectorAll<HTMLButtonElement>('[data-f]')], V = [...el.querySelectorAll<HTMLElement>('[data-forma]')], mosso = document.documentElement.classList.contains('mosso');
  B.forEach((b, k) => b.addEventListener('click', () => { B.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); V.forEach((v, j) => { v.hidden = j !== k; if (j === k) { v.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); if (mosso) gsap.fromTo(v.querySelectorAll('.pz'), { opacity: 0, scale: .8, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: .55, stagger: .045, ease: 'back.out(1.5)', clearProps: 'all' }); } }); }));
}
