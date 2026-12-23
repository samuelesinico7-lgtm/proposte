import gsap from 'gsap';
// I pali salgono e la rete si tende dall'uno all'altro.
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const L = [...el.children]; gsap.set(L, { '--su': 0, '--rete': 0 });
  const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', once: true } });
  L.forEach((l, i) => { t.to(l, { '--su': 1, duration: .45, ease: 'back.out(1.6)' }, i * .28).to(l, { '--rete': 1, duration: .6, ease: 'power2.inOut' }, i * .28 + .22); });
}
