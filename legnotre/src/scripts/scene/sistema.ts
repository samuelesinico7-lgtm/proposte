import { sistemi } from '../../data/sistemi';
export default function (el: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!, A = q<HTMLInputElement>('[name=a]'), B = q<HTMLInputElement>('[name=b]'), n = (v: string) => Number(v.trim().replace(',', '.')); let corrente = 'muro';
  const mostra = () => {
    const id = q<HTMLInputElement>('[name=s]:checked').value, s = sistemi.find((x) => x.id === id)!; if (id !== corrente) { corrente = id; [A.value, B.value] = s.ini; el.querySelectorAll<HTMLElement>('[data-fig]').forEach((f) => { f.hidden = f.dataset.fig !== id; if (!f.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) f.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); }); }
    q('[data-la]').textContent = s.a; q('[data-lb]').textContent = s.b; const a = n(A.value), b = n(B.value), ok = a > 0 && b > 0 && a < 1000 && b < 1000, m = s.m2 && ok ? s.m2(a, b).toLocaleString('it-IT', { maximumFractionDigits: 1 }) : '';
    const R: [string, string][] = [...(s.m2 ? [['Pannelli a tre strati', m ? `${m} m²` : ''] as [string, string]] : []), ...s.l.map((x) => [x, 'da calcolare'] as [string, string])];
    q('[data-lista]').replaceChildren(...R.map(([x, y]) => { const l = document.createElement('li'), p = document.createElement('span'); p.textContent = y; l.append(x, p); return l; }));
    q('[data-nota]').textContent = ok ? s.nota : 'Scrivete le due misure in metri, per esempio 3,20.';
    const t = `${s.n}: ${s.a.replace(' (m)', '').toLowerCase()} ${A.value} m, ${s.b.replace(' (m)', '').toLowerCase()} ${B.value} m. ${m ? `Pannelli: ${m} m². ` : ''}Altri prodotti: ${s.l.join(', ').toLowerCase().replace(/h20/g, 'H20')}.`; q<HTMLAnchorElement>('[data-chiedi]').href = `${el.dataset.invia}?prodotto=${encodeURIComponent('Sistema completo')}${ok ? `&messaggio=${encodeURIComponent(t)}` : ''}`;
  };
  el.addEventListener('input', mostra); mostra();
}
