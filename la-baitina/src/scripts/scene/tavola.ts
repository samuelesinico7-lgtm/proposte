// I piatti rotolano in tavola mentre i nomi salgono uno dopo l'altro.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  el.querySelectorAll<HTMLElement>('[data-piatto]').forEach((p) => { const v = Number(p.dataset.piatto); gsap.fromTo(p, { xPercent: 85 * v, rotation: 190 * v }, { xPercent: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'center 55%', scrub: .7 } }); });
  el.querySelectorAll('li').forEach((l) => gsap.fromTo(l.firstElementChild, { yPercent: 110, rotate: 5 }, { yPercent: 0, rotate: 0, duration: .9, ease: 'back.out(1.4)', scrollTrigger: { trigger: l, start: 'top 90%', once: true } }));
}
