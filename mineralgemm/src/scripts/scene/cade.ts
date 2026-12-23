// Prima schermata: le pietre cadono sul banco. Si trascinano con il mouse, con il dito si toccano: la pagina resta sempre libera di scorrere.
import M from 'matter-js';
import sagome from '../../data/sagome.json';
import gsap from 'gsap';
export default function (el: HTMLElement) {
  const E = [...el.querySelectorAll<HTMLElement>('[data-pietra]')], et = el.querySelector<HTMLElement>('[data-etichetta]')!, mosso = document.documentElement.classList.contains('mosso');
  const eng = M.Engine.create({ enableSleeping: true, gravity: { x: 0, y: 1, scale: .0014 } }); let W = 0, H = 0, corpi: { b: Matter.Body; e: HTMLElement; ox: number; oy: number }[] = [], muri: Matter.Body[] = [], scelta = -1, vista = true, gira = false;
  const G = (sagome as { i: string; w: number; h: number; v: number[] }[]);
  function monta() {
    W = el.clientWidth; H = el.clientHeight; M.Composite.clear(eng.world, false); corpi = [];
    const tel = W < 700, n = tel ? 15 : W < 1100 ? 20 : E.length, lato = tel ? Math.min(W * .235, H * .33) : Math.min(W * .112, H * .3), op = { isStatic: true, friction: .8 };
    muri = [M.Bodies.rectangle(W / 2, H + 57, W * 3, 120, op), M.Bodies.rectangle(-60, H / 2 - 1500, 120, H + 4000, op), M.Bodies.rectangle(W + 60, H / 2 - 1500, 120, H + 4000, op)]; M.Composite.add(eng.world, muri);
    E.forEach((e, k) => {
      e.hidden = k >= n; if (k >= n) return; const g = G[k], q = lato * (.8 + .42 * ((k * 7) % 5) / 4) / Math.max(g.w, g.h), w = g.w * q, h = g.h * q; e.style.width = w + 'px'; e.style.height = h + 'px';
      const v = []; for (let j = 0; j < g.v.length; j += 2) v.push({ x: g.v[j] * w, y: g.v[j + 1] * h }); const c = M.Vertices.centre(v as Matter.Vector[]);
      const b = M.Bodies.fromVertices(((k * .618 + .12) % 1) * (W - w) + w / 2, -h - Math.floor(k / (tel ? 3 : 6)) * lato * 1.25 - (k % 3) * 40, [v as Matter.Vector[]], { restitution: .16, friction: .55, frictionStatic: .9, density: .0016, angle: (k % 7 - 3) * .25 });
      corpi.push({ b, e, ox: c.x, oy: c.y }); e.style.transformOrigin = `${c.x}px ${c.y}px`; M.Composite.add(eng.world, b);
    });
  }
  const disegna = () => { for (const { b, e, ox, oy } of corpi) e.style.transform = `translate3d(${(b.position.x - ox).toFixed(1)}px,${(b.position.y - oy).toFixed(1)}px,0) rotate(${b.angle.toFixed(4)}rad)`; if (scelta >= 0) { const c = corpi[scelta]?.b; if (c) et.style.transform = `translate(${Math.max(8, Math.min(W - et.offsetWidth - 8, c.position.x - et.offsetWidth / 2)).toFixed(0)}px,${Math.max(4, c.bounds.min.y - et.offsetHeight - 12).toFixed(0)}px)`; } };
  let resto = 0; const passo = (_: number, dt: number) => { resto = Math.min(50, resto + dt); while (resto >= 16.6) { M.Engine.update(eng, 16.6); resto -= 16.6; } disegna(); if (!presa && corpi.every((c) => c.b.isSleeping)) ferma(); };
  const avvia = () => { if (!gira && vista && !document.hidden) { gira = true; gsap.ticker.add(passo); } }, ferma = () => { gira = false; gsap.ticker.remove(passo); };
  const sveglia = () => { corpi.forEach((c) => M.Sleeping.set(c.b, false)); avvia(); };
  let presa: Matter.Constraint | null = null;
  function posa() { ferma(); monta(); if (mosso) avvia(); else { for (let i = 0; i < 700; i++) M.Engine.update(eng, 16.6); disegna(); } }
  function mostra(k: number) { scelta = k; const e = corpi[k].e; et.querySelector('b')!.textContent = e.dataset.nome!; et.querySelector('.in span')!.textContent = e.dataset.dove!; et.dataset.id = e.dataset.pietra; et.hidden = false; disegna(); if (mosso) gsap.fromTo(et.firstElementChild, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .3 }); }
  E.forEach((e, k) => {
    let x0 = 0, y0 = 0, mossa = false;
    e.addEventListener('pointerdown', (ev) => { x0 = ev.clientX; y0 = ev.clientY; mossa = false; if (ev.pointerType !== 'mouse' || ev.button || !mosso) return; ev.preventDefault(); e.setPointerCapture(ev.pointerId); const r = el.getBoundingClientRect(), p = { x: ev.clientX - r.left, y: ev.clientY - r.top }, b = corpi[k].b; presa = M.Constraint.create({ pointA: p, bodyB: b, pointB: M.Vector.rotate(M.Vector.sub(p, b.position), 0), stiffness: .14, damping: .1, length: 0 }); M.Composite.add(eng.world, presa); sveglia(); });
    e.addEventListener('pointermove', (ev) => { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) mossa = true; if (presa && e.hasPointerCapture(ev.pointerId)) { const r = el.getBoundingClientRect(); presa.pointA = { x: Math.max(0, Math.min(W, ev.clientX - r.left)), y: Math.min(H, ev.clientY - r.top) }; } });
    const lascia = () => { if (presa) { M.Composite.remove(eng.world, presa); presa = null; const b = corpi[k].b, v = M.Body.getVelocity(b), s = Math.hypot(v.x, v.y); if (s > 26) M.Body.setVelocity(b, { x: v.x / s * 26, y: v.y / s * 26 }); } }; e.addEventListener('pointerup', lascia); e.addEventListener('pointercancel', lascia);
    e.addEventListener('click', (ev) => { if (mossa && ev.detail) return; mostra(k); if (mosso) { const b = corpi[k].b; sveglia(); M.Body.setVelocity(b, { x: (W / 2 - b.position.x) / W * 5, y: -Math.min(11, H * .026) }); M.Body.setAngularVelocity(b, (k % 2 ? 1 : -1) * .05); } });
  });
  et.addEventListener('click', () => dispatchEvent(new CustomEvent('pietra', { detail: et.dataset.id })));
  new IntersectionObserver(([x]) => { vista = x.isIntersecting; if (!mosso) return; if (vista) avvia(); else ferma(); }).observe(el);
  document.addEventListener('visibilitychange', () => (document.hidden ? ferma() : mosso && avvia()));
  let l = innerWidth, t = 0; addEventListener('resize', () => { if (innerWidth === l) return; l = innerWidth; clearTimeout(t); t = window.setTimeout(() => { et.hidden = true; scelta = -1; posa(); }, 200); });
  posa(); el.classList.add('vivo');
}
