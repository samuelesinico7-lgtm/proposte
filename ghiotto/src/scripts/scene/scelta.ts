import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Mostra l'attrezzo adatto al lavoro scelto. L'indirizzo accetta ?settore=industria.
export default function (el: HTMLElement) {
  const S = [...el.querySelectorAll<HTMLInputElement>('input[name=s]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches; let ora = '';
  const chi = new URLSearchParams(location.search).get('settore'), v = S.find((x) => x.value === chi); if (v) v.checked = true;
  const metti = () => {
    const s = S.find((x) => x.checked)!.value; el.querySelectorAll<HTMLElement>('[data-la]').forEach((f) => (f.hidden = f.dataset.la !== s));
    const k = el.querySelector<HTMLInputElement>(`input[name=l-${s}]:checked`)!.value; if (k === ora) return; const primo = !ora; ora = k;
    el.querySelectorAll<HTMLElement>('[data-es]').forEach((a) => { a.hidden = a.dataset.es !== k; if (!a.hidden && !primo && !fermo) { gsap.fromTo(a.querySelector('.im'), { x: 40, rotate: 5, autoAlpha: 0 }, { x: 0, rotate: 0, autoAlpha: 1, duration: .6, ease: 'power3.out', clearProps: 'all' }); gsap.fromTo(a.querySelector('.te')!.children, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .45, stagger: .05, ease: 'power2.out' }); } }); ScrollTrigger.refresh();
  };
  el.addEventListener('change', metti); metti();
}
