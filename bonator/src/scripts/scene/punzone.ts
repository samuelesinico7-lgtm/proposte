// Il punzone si imprime: la cornice si disegna, i segni scendono uno dopo l'altro.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const s = el.querySelector('svg')!, c = s.querySelector<SVGPathElement>('[data-tr]')!, L = c.getTotalLength();
  gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 78%', once: true } }).fromTo(c, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' })
    .from([...s.children].slice(1), { scale: 1.5, autoAlpha: 0, transformOrigin: '50% 50%', duration: .4, ease: 'power3.in', stagger: .16 }, .75).to(s, { y: 5, duration: .07, yoyo: true, repeat: 1 }, '>-.02');
}
