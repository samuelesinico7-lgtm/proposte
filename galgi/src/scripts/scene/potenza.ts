// La potenza cresce da 3 kW a 2 MW mentre si scorre.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return; const k = el.querySelector('[data-kw]')!, un = el.querySelector('[data-un]')!, a = el.querySelector<HTMLElement>('[data-asta]')!, s = { p: 0 };
  const dis = () => { const v = 3 * (2000 / 3) ** s.p, mw = v >= 1000; k.textContent = mw ? (v / 1000).toLocaleString('it-IT', { maximumFractionDigits: 1 }) : String(Math.round(v)); un.textContent = mw ? 'MW' : 'kW'; a.style.setProperty('--p', String(.0015 + s.p * .9985)); };
  gsap.to(s, { p: 1, ease: 'none', onUpdate: dis, scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 12%', scrub: .5 } }); dis();
}
