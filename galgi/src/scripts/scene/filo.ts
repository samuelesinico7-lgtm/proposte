import gsap from 'gsap';
// Il cavo corre da un morsetto all'altro seguendo lo scorrimento.
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(el.querySelector('.cavo i'), { '--f': 0 }, { '--f': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 65%', end: 'bottom 70%', scrub: .4 } });
}
