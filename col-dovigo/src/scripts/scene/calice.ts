// Il calice si riempie mentre la pagina scende (quattordici livelli sfumati fra loro).
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const c = el.querySelector('canvas')!, x = c.getContext('2d')!, N = 14, B = el.dataset.base!, I: HTMLImageElement[] = []; let k = 0, chiesto = false; const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dis = () => { chiesto = false; const s = k * (N - 1), a = Math.floor(s), i = I[a], j = I[Math.min(N - 1, a + 1)]; if (!i?.complete || !i.naturalWidth) return; x.clearRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); if (s - a > .02 && j?.complete && j.naturalWidth) { x.globalAlpha = s - a; x.drawImage(j, 0, 0, c.width, c.height); x.globalAlpha = 1; } };
  const chiedi = () => { if (!chiesto) { chiesto = true; requestAnimationFrame(dis); } };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); for (let n = 0; n < N; n++) { const i = new Image(); i.src = `${B}${String(n).padStart(2, '0')}.webp`; i.onload = chiedi; I.push(i); } } }, { rootMargin: '100%' }).observe(el);
  if (fermo) { k = 1; return; } const st = innerWidth < 861; ScrollTrigger.create({ trigger: st ? c : el, start: st ? 'top 80%' : 'top 40%', end: st ? 'bottom 75%' : 'bottom 105%', onUpdate: (s) => { k = s.progress; chiedi(); }, onRefresh: (s) => { k = s.progress; chiedi(); } });
}
