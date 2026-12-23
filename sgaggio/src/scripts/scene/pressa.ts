import gsap from 'gsap';
// Cambia pressa e tonnellate seguendo il cursore; l'immagine nuova entra solo quando è già caricata.
export default function (el: HTMLElement) {
  const P: { t: number; src: string; set: string; w: number; h: number }[] = JSON.parse(el.dataset.presse!), I = [...el.querySelectorAll<HTMLImageElement>('.vis img')], c = el.querySelector<HTMLInputElement>('input')!, n = el.querySelector('[data-t]')!, nome = el.querySelector('[data-nome]')!;
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches; let su = 0, ora = +c.value, turno = 0; const v = { t: P[ora].t };
  async function mostra(k: number) {
    if (k === ora) return; const verso = k > ora ? 1 : -1, p = P[k], io = ++turno; ora = k;
    c.setAttribute('aria-valuetext', `${p.t} tonnellate`); n.parentElement!.classList.toggle('lunga', p.t > 999); nome.textContent = `TOYO Si-${p.t}-6s`;
    gsap.to(v, { t: p.t, duration: fermo ? 0 : .5, ease: 'power2.out', overwrite: true, onUpdate: () => { n.textContent = String(Math.round(v.t)); } });
    const nuova = new Image(); nuova.sizes = I[0].sizes; nuova.srcset = p.set; nuova.src = p.src; try { await nuova.decode(); } catch { /* resta quella di prima */ return; } if (io !== turno) return;
    const a = I[su], b = I[1 - su]; su = 1 - su; b.srcset = p.set; b.src = p.src; b.width = p.w; b.height = p.h; b.alt = `Pressa a iniezione elettrica TOYO Si-${p.t}-6s`; b.removeAttribute('aria-hidden'); a.alt = ''; a.setAttribute('aria-hidden', 'true');
    gsap.timeline({ defaults: { duration: fermo ? 0 : .45, ease: 'power3.out', overwrite: true } }).to(a, { opacity: 0, xPercent: -5 * verso, duration: fermo ? 0 : .22 }, 0).fromTo(b, { opacity: 0, xPercent: 7 * verso }, { opacity: 1, xPercent: 0 }, .04);
  }
  c.addEventListener('input', () => mostra(+c.value));
  el.addEventListener('pressa', (e) => { const k = P.findIndex((p) => p.t >= (e as CustomEvent<number>).detail), j = k < 0 ? P.length - 1 : k; c.value = String(j); mostra(j); });
}
