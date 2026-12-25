// Disegna l'albero in proporzione con le misure scritte nel modulo qui sotto.
export default function (el: HTMLElement) {
  const D = document.querySelector<HTMLInputElement>('input[name="diametro"]'), L = document.querySelector<HTMLInputElement>('input[name="lunghezza"]'); if (!D || !L) return;
  const q = <T extends Element>(s: string) => el.querySelector<T>(s)!, P = q<SVGPathElement>('[data-alb] path'), nota = q('[data-nota]').textContent!;
  const F = [[0, .1, .42], [.1, .24, .62], [.24, .34, .78], [.34, .7, 1], [.7, .8, .78], [.8, .92, .56], [.92, 1, .38]];
  const agg = () => {
    const d = Number(D.value), l = Number(L.value), ok = d > 0 && l > 0, a = ok ? d : 60, b = ok ? l : 480; let k = Math.min(1000 / b, 150 / a); k = Math.max(k, 6 / a); const w = Math.min(b * k, 1000), x0 = 600 - w / 2, r = (a * k) / 2, y = 90;
    const su = F.flatMap(([p, s, f]) => [`${x0 + p * w} ${y - r * f}`, `${x0 + s * w} ${y - r * f}`]), giu = [...F].reverse().flatMap(([p, s, f]) => [`${x0 + s * w} ${y + r * f}`, `${x0 + p * w} ${y + r * f}`]);
    P.setAttribute('d', `M${[...su, ...giu].join('L')}Z`); P.style.opacity = ok ? '1' : '.28';
    q('[data-quota]').setAttribute('d', ok ? `M${x0} 178V194M${x0 + w} 178V194M${x0} 186H${x0 + w}` : ''); q('[data-l]').textContent = ok ? `${l} mm, Ø ${d} mm` : '';
    q('[data-nota]').textContent = ok ? (l / d > 25 ? 'Albero lungo e sottile: scrivete anche la freccia massima ammessa.' : 'Le proporzioni sono quelle che avete scritto. La forma è indicativa.') : nota;
  };
  D.addEventListener('input', agg); L.addEventListener('input', agg); agg();
}
