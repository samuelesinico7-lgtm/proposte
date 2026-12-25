import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const D = [8, 2.5, .4, .1], C: [string, string, string][] = [['#6b321b', '#a05530', '#52240f'], ['#96502e', '#c67a4c', '#7f4123'], ['#6b321b', '#a05530', '#52240f'], ['#eda06a', '#ffd0a5', '#cf7a45']];
export default function (el: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = el.querySelector('canvas')!, x = cv.getContext('2d')!, L = [...el.querySelectorAll('li')], bar = el.querySelector<HTMLElement>('.sc i')!, sc = el.querySelector('.sc span')!, s = { k: 0 }; let w = 0, h = 0, r = 1;
  const mis = () => { r = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.round(w * r); cv.height = Math.round(h * r); disegna(); };
  const disegna = () => {
    if (!w) return; const o = w > h, cx = o ? w * .71 : w / 2, cy = o ? h * .53 : h * .67, vista = Math.min(o ? h * .74 : w * .86, o ? w * .5 : h * .5), i = Math.min(2, Math.floor(s.k)), f = s.k - i, dm = D[i] * Math.pow(D[i + 1] / D[i], f), px = vista / dm;
    x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
    D.forEach((d, n) => { const R = (d * px) / 2; if (R < .6) return; const g = x.createRadialGradient(cx - R * .35, cy - R * .4, 0, cx, cy, R * 1.05), c = C[n]; g.addColorStop(0, c[1]); g.addColorStop(.7, c[0]); g.addColorStop(1, c[2]); x.globalAlpha = 1; x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); if (R < 3 * Math.max(w, h)) { x.strokeStyle = 'rgb(255 232 214 / .5)'; x.lineWidth = 1.5; x.stroke(); } });
    // Riferimento di scala: la barra più grande che sta in un quinto dello schermo.
    const max = Math.min(w * .22, 240) / px, u = Math.pow(10, Math.floor(Math.log10(max))), m = max / u >= 5 ? 5 * u : max / u >= 2 ? 2 * u : u; bar.style.width = `${m * px}px`; sc.textContent = m >= 1 ? `${m} mm` : m >= .1 ? `${m.toFixed(1).replace('.', ',')} mm` : `${Math.round(m * 1000)} micron`;
    L.forEach((l, n) => { l.style.opacity = String(gsap.utils.clamp(0, 1, 1.9 - Math.abs(s.k - n) * 4.2)); });
  };
  mis(); ScrollTrigger.addEventListener('refresh', mis);
  const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 }, onUpdate: disegna }); t.to({}, { duration: .25 }); for (let n = 1; n < 4; n++) t.to(s, { k: n, duration: 1, ease: 'power1.inOut' }).to({}, { duration: .4 });
}
