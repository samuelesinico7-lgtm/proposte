// Le schede si impilano: quella sotto si rimpicciolisce appena mentre arriva la successiva.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso') || innerHeight < 520) return; const s = [...el.children] as HTMLElement[];
  s.forEach((x, i) => { const d = s[i + 1]; if (d) gsap.to(x.firstElementChild, { scale: .92, rotate: i % 2 ? 1.2 : -1.2, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'top 12%', scrub: true } }); });
}
