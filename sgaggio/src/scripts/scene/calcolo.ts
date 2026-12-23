import gsap from 'gsap';
// Ricalcola a ogni cifra e sposta la pressa della pagina sul modello adatto.
export default function (el: HTMLElement) {
  const f = el as HTMLFormElement, g = (n: string) => f.elements.namedItem(n) as HTMLInputElement, r = f.querySelector('[data-r]')!, s = f.querySelector('[data-s]')!, v = f.querySelector<HTMLAnchorElement>('[data-v]')!, lato = f.querySelector<HTMLElement>('[data-lato]')!, la = f.querySelector('[data-la]')!, pr = document.querySelector('[data-scena=pressa]'), tondo = (x: number) => x < 10 ? Math.max(1, Math.round(x)) : x < 100 ? Math.round(x / 5) * 5 : Math.round(x / 10) * 10, it = (x: number) => x.toLocaleString('it-IT', { useGrouping: 'always' } as Intl.NumberFormatOptions);
  let muove = false;
  function calcola() {
    const t = g('f').value === 't', a = +g('a').value, b = +g('b').value, n = Math.round(+g('n').value), [k1, k2] = g('m').value.split('|').map(Number); lato.hidden = t; la.textContent = t ? 'Diametro' : 'Lunghezza';
    if (!(a > 0) || (!t && !(b > 0)) || !(n > 0)) { r.textContent = '–'; s.textContent = 'Scrivete le misure del pezzo per vedere la stima.'; return; }
    const area = (t ? Math.PI * a * a / 4 : a * b) / 100 * n, x = tondo(area * k1), y = tondo(area * k2), mat = (g('m') as unknown as HTMLSelectElement).selectedOptions[0].text; r.textContent = x === y ? `${it(x)} t` : `${it(x)}–${it(y)} t`;
    s.textContent = `Area totale ${it(Math.round(area))} cm². ` + (y > 1300 ? 'Si superano le 1300 tonnellate della gamma TOYO: conviene meno pezzi per stampata.' : y > 1000 ? 'Serve una pressa sopra le 1000 tonnellate. La gamma TOYO arriva a 1300.' : 'Qui sopra vedete la prima pressa che copre il valore più alto.');
    v.href = `${f.dataset.contatti}?lavoro=${encodeURIComponent('Presse a iniezione')}&messaggio=${encodeURIComponent(`Pezzo ${t ? 'rotondo, diametro ' + a : a + ' × ' + b} mm, ${mat}, ${n} per stampata. Stima del sito: ${r.textContent}.`)}`;
    if (muove) pr?.dispatchEvent(new CustomEvent('pressa', { detail: y }));
  }
  f.addEventListener('input', () => { muove = true; calcola(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.fromTo(r, { y: 8 }, { y: 0, duration: .3, overwrite: true }); });
  f.addEventListener('submit', (e) => e.preventDefault()); calcola();
}
