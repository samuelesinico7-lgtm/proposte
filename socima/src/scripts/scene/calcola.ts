// Dal peso da muovere al diametro del cilindro. Formule di base: F = p · A, con margine per attriti e accelerazioni.
const DIAM = [8, 10, 12, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320];
const STELO: Record<number, number> = { 8: 4, 10: 4, 12: 6, 16: 6, 20: 8, 25: 10, 32: 12, 40: 16, 50: 20, 63: 20, 80: 25, 100: 25, 125: 32, 160: 40, 200: 40, 250: 50, 320: 63 };
const it = (v: number, d = 0) => v.toLocaleString('it-IT', { maximumFractionDigits: d, minimumFractionDigits: d, useGrouping: 'always' as any });

export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, g = el.querySelector('[data-cil]')!, dt = el.querySelector<HTMLAnchorElement>('[data-manda]')!, dove = dt.getAttribute('href')!;
  const num = (n: string) => { const i = f.elements.namedItem(n) as HTMLInputElement, a = Number(i.min), b = Number(i.max), v = Number(i.value.replace(',', '.')); return Math.min(b, Math.max(a, Number.isFinite(v) ? v : a)); };
  const scrivi = (k: string, v: string) => el.querySelectorAll(`[data-r=${k}]`).forEach((x) => (x.textContent = v));
  const conta = () => {
    const kg = num('peso'), corsa = num('corsa'), p = num('pressione'), verso = (f.elements.namedItem('verso') as RadioNodeList).value;
    const serve = kg * 9.81 * (verso === 'su' ? 1 : 0.2), utile = verso === 'su' ? 0.6 : 0.7; // quota di spinta che conviene usare
    const area = (d: number) => (Math.PI * d * d) / 4, spinta = (d: number) => p * 0.1 * area(d);
    const d = DIAM.find((x) => spinta(x) * utile >= serve), D = d ?? 320, a = area(D), at = a - area(STELO[D]);
    scrivi('diametro', d ? `Ø ${d} mm` : 'Oltre Ø 320 mm'); scrivi('serve', `${it(serve)} N`); scrivi('spinta', `${it(spinta(D))} N`); scrivi('uso', `${it((serve / spinta(D)) * 100)}%`);
    scrivi('aria', `${it(((a + at) * corsa * (p + 1)) / 1e6, 2)} litri`);
    scrivi('nota', d ? (verso === 'su' && kg > 10 ? "Il carico è sollevato: serve anche un blocco di sicurezza, perché se manca l'aria scende." : '') : 'Conviene un moltiplicatore di pressione, o più cilindri insieme. Scriveteci.');
    // Disegno in scala: corpo, stelo, carico.
    const alt = Math.max(34, Math.min(150, 30 + D * 0.5)), L = 250, y = 110 - alt / 2, st = Math.max(8, alt * 0.24);
    g.innerHTML = `<rect x="20" y="${y}" width="${L}" height="${alt}" rx="5" fill="#d3d7db"/><rect x="20" y="${y + alt * 0.16}" width="${L}" height="${alt * 0.12}" fill="#fff" opacity=".8"/><rect x="14" y="${y - 5}" width="30" height="${alt + 10}" rx="5" fill="#454c54"/><rect x="${L - 4}" y="${y - 5}" width="30" height="${alt + 10}" rx="5" fill="#454c54"/><g class="st"><rect x="${L + 26}" y="${110 - st / 2}" width="130" height="${st}" fill="#8f979f"/><rect x="${L + 156}" y="${110 - 46}" width="92" height="92" rx="8" fill="#cf0d15"/><text x="${L + 202}" y="117" text-anchor="middle" fill="#fff">${it(kg)} kg</text></g><rect x="${L - 4}" y="${y - 5}" width="30" height="${alt + 10}" rx="5" fill="#454c54"/><text x="${20 + L / 2}" y="${y + alt + 32}" text-anchor="middle" fill="#1d2126">${d ? `Ø ${d}` : 'Ø > 320'}</text>`;
    dt.href = `${dove}?lavoro=${encodeURIComponent('Pneumatica')}&messaggio=${encodeURIComponent(`Cerco un cilindro.\nCarico: ${it(kg)} kg, movimento ${verso === 'su' ? 'verticale' : 'orizzontale'}\nCorsa: ${it(corsa)} mm\nPressione: ${it(p, 1)} bar\nDiametro indicativo dal sito: ${d ? `${d} mm` : 'oltre 320 mm'}\nCicli al minuto: `)}`;
  };
  f.addEventListener('submit', (e) => e.preventDefault());
  f.addEventListener('input', conta);
  f.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.type === 'number') i.value = String(num(i.name)); conta(); });
  conta();
}
