import gsap from 'gsap';
export default function (el: HTMLElement) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; el.querySelectorAll<HTMLElement>('[data-u]').forEach((u, i) => gsap.from(u, { left: '0%', duration: 1.5, delay: i * .05, ease: 'elastic.out(1,.55)', scrollTrigger: { trigger: u, start: 'top 85%', once: true } })); }
