// Si parte dalla stanza ancora buia, ci si avvicina alla finestra aperta e si esce sull'Altopiano.
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export default function (el: HTMLElement) {
  const st = el.querySelector<HTMLElement>('.stanza')!, tx = el.querySelector<HTMLElement>('.tx')!, img = el.querySelector<HTMLImageElement>('.fuori img')!, fin = el.querySelector<HTMLElement>('.fin')!, ciao = st.querySelector('p')!;
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.set(img, { xPercent: -50, x: 0 });
  const w = fin.offsetWidth, scala = Math.max(innerWidth / (w * .427), innerHeight / (w * .29)) * 1.35;
  const passeggia = () => { const g = Math.max(0, (img.offsetWidth - innerWidth) / 2) * .92; if (g > 20) gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut' } }).to(img, { x: g, duration: Math.min(40, g / 9 + 6) }).to(img, { x: -g, duration: Math.min(80, g / 4.5 + 12) }).to(img, { x: 0, duration: Math.min(40, g / 9 + 6) }); };
  const s = SplitText.create(tx.querySelector('h1')!, { type: 'words', aria: 'auto' }), tl = gsap.timeline({ paused: true, onComplete: passeggia });
  tl.from(st, { opacity: 0, duration: .01 }, 0).fromTo(ciao, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .7 }, .15).to(ciao, { autoAlpha: 0, duration: .35, ease: 'none' }, 1.35)
    .fromTo(fin, { scale: 1 }, { scale: scala, duration: 2.5, ease: 'power3.in' }, .75).fromTo(img, { scale: 1.16 }, { scale: 1, duration: 3.4, ease: 'power2.out' }, .75).to(st, { autoAlpha: 0, duration: .3, ease: 'none' }, 3).set(tx, { visibility: 'visible' }, 2.75)
    .from(s.words, { yPercent: 70, opacity: 0, rotate: 4, stagger: .07, duration: .9, ease: 'back.out(1.5)' }, 2.8).from(tx.querySelectorAll('.lead, .btn'), { y: 30, opacity: 0, stagger: .09, duration: .8 }, 3.2);
  const via = () => tl.play(), foto = [img, fin.querySelector('img')!]; Promise.race([Promise.all(foto.map((i) => i.decode().catch(() => 0))), new Promise((r) => setTimeout(r, 2500))]).then(via);
}
