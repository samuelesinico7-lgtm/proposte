import gsap from 'gsap';
export default function (el: SVGSVGElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const p = gsap.utils.toArray<SVGGeometryElement>('path, circle', el); p.forEach((x) => { x.setAttribute('pathLength', '1'); });
  gsap.set(p, { strokeDasharray: '1 1.01', strokeDashoffset: 1.005 });
  gsap.to(p, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', stagger: { amount: 1.1 }, scrollTrigger: { trigger: el, start: 'top 78%', once: true }, onComplete: () => { gsap.set(p, { clearProps: 'strokeDasharray,strokeDashoffset' }); } });
}
