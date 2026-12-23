import gsap from 'gsap';
export default function (el: HTMLElement) {
  const P = [...el.querySelectorAll<HTMLElement>('[data-p]')], r = el.querySelector<HTMLInputElement>('input')!, T: number[] = JSON.parse(r.dataset.t!), o = el.querySelector('[data-ton]')!, q = el.querySelector('[data-q]')!, n = (v: number) => (v > 999 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, '0')}` : v);
  const fai = () => { const t = T[+r.value], ok = P.filter((p) => +p.dataset.p! >= t).length; r.style.setProperty('--v', `${(+r.value / 8) * 100}%`); r.setAttribute('aria-valuetext', `${t} tonnellate`); P.forEach((p) => p.classList.toggle('no', +p.dataset.p! < t)); o.textContent = `${n(t)} t`; q.textContent = +r.value === 0 ? 'Tutte e 24 le presse. Le due a camera calda, in arancio, lavorano la zama.' : ok === 1 ? 'Una pressa arriva a questa forza: è la più grande che abbiamo.' : `${ok} presse da ${n(t)} tonnellate in su${t > 130 ? ', tutte a camera fredda' : ''}.`; };
  r.addEventListener('input', fai); fai(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.fromTo(P, { scaleY: 0 }, { scaleY: 1, ease: 'none', stagger: .05, scrollTrigger: { trigger: el.querySelector('.mu'), start: 'top 92%', end: 'top 30%', scrub: .5 } });
}
