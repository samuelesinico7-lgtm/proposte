// Cinque corde, una sotto ogni nota. All'inizio sono storte e rosse; scorrendo si tendono una alla volta. La campana oscilla e a ogni colpo le fa vibrare.
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const c = el.querySelector('canvas')!, x = c.getContext('2d')!, L = [...el.querySelectorAll<HTMLElement>('li')], [bt, cp] = el.querySelectorAll<HTMLElement>('.gr img'), fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = [.95, -.8, 1, -.9, .85], o = S.map(() => ({ k: fermo ? 0 : 1 })), y: number[] = []; let W = 0, H = 0, d = 1, passo = 40, vista = false, vivo = false;
  const misura = () => { const r = el.getBoundingClientRect(); d = Math.min(devicePixelRatio, 3); W = r.width; H = r.height; c.width = W * d; c.height = H * d; L.forEach((l, i) => (y[i] = l.getBoundingClientRect().bottom - r.top)); passo = y[1] - y[0]; dis(performance.now()); };
  const T = 2.6, OR = [217, 176, 108], RO = [232, 92, 84];
  const dis = (ms: number) => {
    const t = ms / 1000, f = ((t / T) * 2) % 1, colpo = fermo ? 0 : Math.exp(-f * 3.2);
    if (!fermo) { const a = Math.cos((t / T) * Math.PI * 2); cp.style.transform = `rotate(${a * 5.5}deg)`; bt.style.transform = `rotate(${Math.cos((t / T) * Math.PI * 2 - .5) * -8}deg)`; }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const k = o[i].k, A = passo * (.05 + .13 * k) * colpo, n = 11 - i * 2; x.beginPath();
      for (let px = 0; px <= W + 5; px += 5) { const q = px / W, e = Math.sin(q * Math.PI), v = y[i] + e * (S[i] * k * passo * .3 * Math.sin(q * Math.PI * (2 + i * .5) + t * (.9 + i * .2)) + A * Math.sin(q * Math.PI * n) * Math.cos(t * (15 + i * 4))); px ? x.lineTo(px, v) : x.moveTo(px, v); }
      x.strokeStyle = `rgba(${OR.map((g, j) => Math.round(g + (RO[j] - g) * k)).join()},${.6 + .4 * colpo})`; x.stroke();
    }
  };
  const giro = (ms: number) => { if (!vista) { vivo = false; return; } dis(ms); requestAnimationFrame(giro); };
  new ResizeObserver(misura).observe(el); document.fonts.ready.then(misura); if (fermo) return;
  new IntersectionObserver((e) => { vista = e[0].isIntersecting; if (vista && !vivo) { vivo = true; requestAnimationFrame(giro); } }).observe(el);
  gsap.set(L, { opacity: .45 }); const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1 }, scrollTrigger: { trigger: el.querySelector('ul'), start: 'top 78%', end: 'bottom 62%', scrub: .6 } });
  o.forEach((p, i) => tl.to(p, { k: 0 }, i * .55).to(L[i], { opacity: 1 }, i * .55));
}
