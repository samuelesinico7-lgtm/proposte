// Sequenza di immagini comandata dallo scroll. All'arrivo parte da sola fino a «ingresso», poi segue la pagina.
// data-n fotogrammi, data-ingresso ultimo fotogramma dell'arrivo, data-tempi quando compare ogni frase (0-1).
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function (el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const c = el.querySelector('canvas')!, x = c.getContext('2d', { alpha: false })!, d = el.dataset, N = +d.n!, I = +(d.ingresso || 0), alto = innerHeight > innerWidth, B = `${d.base}${alto ? 'm' : 'd'}/`;
  const P: (HTMLImageElement | undefined)[] = Array(N), ok = (n: number) => { const i = P[n]; return i?.complete && i.naturalWidth ? i : undefined; }, st = { f: 0 }; let chiesto = false, quieto = 0;
  const vicino = (n: number) => { for (let k = 0; k < N; k++) { const i = ok(n - k) || ok(n + k); if (i) return i; } };
  const dis = () => { chiesto = false; const a = Math.floor(st.f + .001), r = st.f - a, i = vicino(a); if (!i) return; if (c.width !== i.naturalWidth) { c.width = i.naturalWidth; c.height = i.naturalHeight; } x.globalAlpha = 1; x.drawImage(i, 0, 0); const j = ok(a + 1); if (r > .05 && ok(a) && j) { x.globalAlpha = r; x.drawImage(j, 0, 0); } c.classList.add('su'); };
  // In movimento due fotogrammi vicini si fondono; appena ci si ferma resta solo il più vicino, nitido.
  const nitido = () => { const i = ok(Math.round(st.f)); if (i) { x.globalAlpha = 1; x.drawImage(i, 0, 0); } };
  const chiedi = () => { clearTimeout(quieto); quieto = window.setTimeout(nitido, 110); if (!chiesto) { chiesto = true; requestAnimationFrame(dis); } };
  const L: number[] = []; for (let n = 0; n <= I; n += 3) L.push(n); for (const p of [8, 4, 2, 1]) for (let n = 0; n < N; n += p) if (!L.includes(n)) L.push(n); L.push(N - 1);
  let q = 0, attivi = 0; const carica = () => { while (attivi < 8 && q < L.length) { const n = L[q++], i = new Image(); attivi++; i.decoding = 'async'; i.onload = i.onerror = () => { attivi--; P[n] = i; if (Math.abs(n - st.f) < 17) chiedi(); carica(); }; i.src = `${B}${String(n).padStart(3, '0')}.webp`; } }; carica();
  const via = !I || scrollY > innerHeight * .2 ? undefined : gsap.fromTo(st, { f: 0 }, { f: I, duration: +(d.durata || 2.2), delay: .15, ease: 'power2.out', onUpdate: chiedi }), testo = el.querySelector<HTMLElement>('[data-testo]')!, frasi = gsap.utils.toArray<HTMLElement>('[data-passo]', el), M = { f: I };
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: .5 } });
  tl.to(M, { f: N - 1, duration: .95, onUpdate: () => { if (via?.isActive()) { if (tl.progress() < .015) return; via.kill(); } st.f = M.f; chiedi(); } }, .02).to(testo, { yPercent: -10, autoAlpha: 0, duration: .07 }, .02); const nb = el.querySelector('[data-nebbia]'); if (nb) tl.to(nb, { autoAlpha: 0, duration: .1 }, .05);
  // Le frasi si danno il cambio, una per ogni passaggio.
  const a = (d.tempi || '').split(',').map(Number); frasi.forEach((f, k) => { tl.fromTo(f, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: .045 }, a[k]); if (k < frasi.length - 1) tl.to(f, { autoAlpha: 0, y: -26, duration: .035 }, a[k + 1] - .04); }); if (d.fine) tl.to(frasi.at(-1)!, { autoAlpha: 0, y: -26, duration: .035 }, +d.fine); tl.to({}, { duration: .02 }, .98);
  ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onRefresh: chiedi });
}
