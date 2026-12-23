// La macchina entra di lato, come se la sala scorresse, e si ferma al suo posto.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const i = el.querySelector('img'); if (!i || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const s = el.closest('.d') ? 1 : -1;
  gsap.fromTo(i, { xPercent: 7 * s, scale: 1.16 }, { xPercent: 0, scale: 1.02, duration: 1.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
}
