import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { seta } from '../seta';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const palco = el.querySelector<HTMLElement>('.palco')!, c = el.querySelector('canvas')!, testo = el.querySelector('[data-testo]')!, nebbia = el.querySelector('[data-nebbia]')!, fine = el.querySelector('[data-fine]')!, alto = innerHeight > innerWidth;
  const s = seta(c, { max: alto ? 1200 : 2200 }); const st = { k: 0, buio: 1 }; let sporco = true;
  const posa = () => { if (!s) return; const v = innerHeight > innerWidth; s.misura(); if (v) { const W = c.clientWidth, H = c.clientHeight, su = 84, giu = H - (fine as HTMLElement).offsetHeight - 58, px = Math.min(W * .39, (giu - su) / 2.35); s.pari({ centro: [0, (H / 2 - (su + giu) / 2 + px * .1) / (H / 2)], raggio: px / (W / 2) }); } else s.pari({ centro: [.44, 0], raggio: .6 }); sporco = true; };
  if (s) { posa(); s.buio = 1; s.disegna(); palco.classList.add('viva'); }
  // Il drappo respira piano; lo scorrimento lo spinge.
  const batti = (_: number, dt: number) => { if (!s) return; s.tempo += Math.min(dt, 60) / 1000 * (1 - st.k * .92); s.k = st.k; s.buio = st.buio; if (st.k < 1 || sporco) { s.disegna(); sporco = st.k < 1; } };
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .6 } });
  tl.to(testo, { autoAlpha: 0, yPercent: -7, duration: .12 }, .03).to(nebbia, { autoAlpha: 0, duration: .18 }, .06).to(st, { buio: 0, duration: .2 }, .06).to(st, { k: 1, duration: .66, ease: 'sine.inOut' }, .12).fromTo(fine, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .12 }, .72).to({}, { duration: .1 }, .9);
  if (!s) tl.to(el.querySelector('[data-fermo]'), { autoAlpha: 0, duration: .2 }, .5);
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (t) => (t.isActive ? gsap.ticker.add(batti) : gsap.ticker.remove(batti)) }); ScrollTrigger.addEventListener('refresh', posa);
}
