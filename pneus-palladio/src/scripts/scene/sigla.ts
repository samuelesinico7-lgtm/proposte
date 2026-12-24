import gsap from 'gsap';
export default function (el: HTMLElement) {
  const pz = gsap.utils.toArray<SVGTSpanElement>('[data-pz]', el), li = gsap.utils.toArray<HTMLElement>('[data-passo]', el), ruota = el.querySelector<SVGGElement>('[data-ruota]')!;
  if (!document.documentElement.classList.contains('mosso')) { pz.forEach((p) => p.classList.add('ora')); return; }
  const n = pz.length, T = ruota.querySelector('text')!; let ora = -1; const accendi = (i: number) => { if (i === ora) return; ora = i; pz.forEach((p, j) => p.classList.toggle('ora', j === i)); };
  document.fonts.ready.then(() => { // Di quanto deve girare la ruota per portare ogni numero davanti a chi legge.
    const alto = innerHeight > innerWidth, tutto = T.textContent!, gradi = (x: number, y: number) => Math.atan2(x - 800, 2040 - y) * 180 / Math.PI; let da = 0;
    const G = pz.map((p) => { const s = p.textContent!, i = tutto.indexOf(s, da); da = i + s.length; const a = T.getStartPositionOfChar(i), b = T.getEndPositionOfChar(i + s.length - 1); return -(gradi(a.x, a.y) + gradi(b.x, b.y)) / 2 * (alto ? 1 : .55); });
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 }, onUpdate: () => accendi(Math.min(n - 1, Math.max(0, Math.floor(tl.progress() * n)))) });
    gsap.set(ruota, { svgOrigin: '800 2040', rotation: G[0] + 9 }); accendi(0); tl.to(ruota, { rotation: G[0], duration: .12, ease: 'power2.out' }, 0);
    li.forEach((p, i) => { const a = i / n; if (i) tl.to(ruota, { rotation: G[i], duration: .1, ease: 'power2.inOut' }, a - .05); if (i) tl.fromTo(p, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .04 }, a + .01); else gsap.set(p, { autoAlpha: 1 }); if (i < n - 1) tl.to(p, { autoAlpha: 0, y: -22, duration: .03 }, (i + 1) / n - .035); }); tl.to({}, { duration: .01 }, .99);
  });
}
