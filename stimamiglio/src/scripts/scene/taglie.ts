// Le potenze si allungano da sinistra quando il grafico entra nello schermo.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.from(el.querySelectorAll('[data-barra]'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.1, ease: 'power3.out', stagger: .09, scrollTrigger: { trigger: el, start: 'top 72%', once: true } });
}
