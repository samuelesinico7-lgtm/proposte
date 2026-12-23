// Sequenza di immagini 3D a sfondo trasparente. Con il mouse segue lo scroll; sul telefono parte da sola e la pagina resta libera. I pulsanti portano a ogni fase.
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  const c = el.querySelector('canvas')!, x = c.getContext('2d')!, d = el.dataset, N = +d.n!, tocco = matchMedia('(hover: none), (max-width: 860px)').matches, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = `${d.base}${innerWidth * devicePixelRatio > 1100 && !tocco ? 'd' : 'm'}/`, P: (HTMLImageElement | undefined)[] = Array(N), fasi = [...el.querySelectorAll<HTMLElement>('[data-fase]')], bot = [...el.querySelectorAll<HTMLButtonElement>('[data-vai]')], da = bot.map((b) => +b.dataset.vai!), st = { f: fermo ? N - 1 : 0 }; let chiesto = false, ora = -1;
  const ok = (i?: HTMLImageElement) => !!i?.complete && i.naturalWidth > 0, vicino = (n: number) => { for (let k = 0; k < N; k++) { if (ok(P[n - k])) return P[n - k]; if (ok(P[n + k])) return P[n + k]; } };
  const dis = () => { chiesto = false; const f = Math.max(0, Math.min(N - 1, st.f)), a = Math.floor(f + .001), r = f - a, i = vicino(a); el.style.setProperty('--k', String(f / (N - 1))); let q = -1; da.forEach((v, k) => { if (f >= v - .01) q = k; }); if (q !== ora) { ora = q; el.dataset.ora = String(q); fasi.forEach((z) => { const su = +z.dataset.fase! === q; z.classList.toggle('su', su); z.classList.toggle('via', +z.dataset.fase! < q); }); bot.forEach((b, k) => { b.setAttribute('aria-current', String(k === q)); b.classList.toggle('fatto', k <= q); }); }
    bot.forEach((b, k) => b.style.setProperty('--q', String(Math.max(0, Math.min(1, (f - da[k]) / ((da[k + 1] ?? N - 1) - da[k]))))));
    if (!i) return; if (c.width !== i.naturalWidth) { c.width = i.naturalWidth; c.height = i.naturalHeight; } x.clearRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0); const j = P[a + 1]; if (r > .04 && ok(P[a]) && ok(j)) { x.globalAlpha = r; x.drawImage(j!, 0, 0); x.globalAlpha = 1; } };
  const chiedi = () => { if (!chiesto) { chiesto = true; requestAnimationFrame(dis); } };
  // Prima un fotogramma ogni otto, poi quelli in mezzo: la scena è pronta subito e si affina da sola.
  const L: number[] = fermo ? [N - 1] : [0, N - 1]; if (!fermo) for (const p of [8, 4, 2, 1]) for (let n = 0; n < N; n += p) if (!L.includes(n)) L.push(n);
  let q = 0, attivi = 0; const carica = () => { while (attivi < 8 && q < L.length) { const n = L[q++], i = new Image(); attivi++; i.decoding = 'async'; i.onload = i.onerror = () => { attivi--; P[n] = i; if (Math.abs(n - st.f) < 9) chiedi(); carica(); }; i.src = `${B}${String(n).padStart(3, '0')}.webp`; } }; carica(); chiedi();
  if (fermo) { bot.forEach((b, k) => b.addEventListener('click', () => { const f = k + 1 < da.length ? da[k + 1] - 1 : N - 1; st.f = f; if (!P[f]) { const i = new Image(); i.onload = () => { P[f] = i; chiedi(); }; i.src = `${B}${String(f).padStart(3, '0')}.webp`; } chiedi(); })); return; }
  if (tocco) {
    const dur = +d.durata! || 11; let tw: gsap.core.Tween | undefined, visto = false, finito = false; const vai = (a: number, t: number) => { tw?.kill(); tw = gsap.to(st, { f: a, duration: t, ease: 'none', onUpdate: chiedi, onComplete: () => { finito = a >= N - 1; el.classList.toggle('fine', finito); } }); }, pronto = () => P.filter(Boolean).length > N * .45;
    new IntersectionObserver((e) => { visto = e[0].isIntersecting; if (!visto) tw?.pause(); else if (!finito) tw?.resume(); }, { threshold: .45 }).observe(c);
    const via = setInterval(() => { if (visto && pronto() && !document.hidden) { clearInterval(via); gsap.delayedCall(1.1, () => { if (!tw) { vai(N - 1, dur); if (!visto) tw!.pause(); } }); } }, 200);
    bot.forEach((b, k) => b.addEventListener('click', () => { el.classList.remove('fine'); finito = false; st.f = da[k]; chiedi(); vai(N - 1, dur * (1 - da[k] / N)); })); return;
  }
  const S = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', animation: gsap.fromTo(st, { f: 0 }, { f: N - 1, ease: 'none', onUpdate: chiedi }), scrub: .55 });
  bot.forEach((b, k) => b.addEventListener('click', () => { const f = k + 1 < da.length ? (da[k] + da[k + 1]) / 2 : N - 1; scrollTo({ top: S.start + (S.end - S.start) * f / (N - 1), behavior: 'smooth' }); }));
}
