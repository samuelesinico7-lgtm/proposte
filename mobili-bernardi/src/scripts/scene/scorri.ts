// Le foto del negozio scorrono di lato mentre la pagina scende; sul telefono si trascinano con il dito.
import gsap from 'gsap';
export default function (el: HTMLElement) { gsap.matchMedia().add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => { const n = el.querySelector<HTMLElement>('.nas')!, d = () => n.scrollWidth - innerWidth; gsap.fromTo(n, { x: 0 }, { x: () => -d(), ease: 'none', scrollTrigger: { trigger: el, start: 'center 58%', end: () => '+=' + d() * .9, scrub: .4, pin: true, invalidateOnRefresh: true, pinSpacing: true, anticipatePin: 1 } }); }); }
