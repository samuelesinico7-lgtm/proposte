// Le macchine arrivano sul loro lato della pagina come se le portasse un nastro.
import gsap from 'gsap';
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const s = el.closest('.inv') ? 1 : -1; gsap.fromTo(el.querySelector('img'), { xPercent: 45 * s }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 32%', scrub: .7 } }); }
