// La foto di oggi scopre quella di prima mentre si scorre.
import gsap from 'gsap';
export default function (el: HTMLElement) { if (!document.documentElement.classList.contains('mosso')) return; gsap.fromTo(el, { '--p': '4%' }, { '--p': '96%', ease: 'none', scrollTrigger: { trigger: el, start: 'top 62%', end: 'bottom 70%', scrub: .4 } }); }
