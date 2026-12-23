// Il fondo si scalda o si raffredda mentre si passa da un ambiente all'altro della spa.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) { const v = [...el.querySelectorAll<HTMLElement>('li')]; v.forEach((x) => ScrollTrigger.create({ trigger: x, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => { x.classList.toggle('qui', s.isActive); if (s.isActive) gsap.to(el, { backgroundColor: x.dataset.c, duration: .9, overwrite: true }); } })); }
