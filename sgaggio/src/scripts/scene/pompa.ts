import gsap from 'gsap';
// Il pulsante confronta la pompa a giri fissi con quella regolata dall'inverter.
export default function (el: HTMLElement) {
  const b = el.querySelector<HTMLButtonElement>('[data-inv]')!, a = el.querySelector('[data-a]')!, d = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : .7;
  b.addEventListener('click', () => { const su = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(su)); b.textContent = su ? "Spegnete l'inverter" : "Accendete l'inverter"; gsap.to(a, { attr: { d: su ? 'M0 340V110H150V60H260V285H530V130H640V340Z' : 'M0 340V60H150V60H260V60H530V60H640V340Z' }, duration: d, ease: 'power3.inOut', overwrite: true }); });
}
