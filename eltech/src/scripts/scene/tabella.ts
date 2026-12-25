import { fascia, it, kgKm, sezione, tre } from '../../data/filo';
const num = (v: string) => { const t = v.trim().replace(/\s/g, ''); return Number(/,/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t); };
export default function (el: HTMLElement) {
  const D = el.querySelector<HTMLInputElement>('[name=d]')!, K = el.querySelector<HTMLInputElement>('[name=kg]')!, E = el.querySelector('[data-esito]')!, A = el.querySelector<HTMLAnchorElement>('[data-chiedi]')!, base = A.getAttribute('href')!, R = [...el.querySelectorAll<HTMLElement>('tr[data-d]')];
  const calcola = () => {
    const d = num(D.value), kg = num(/^\d{1,3}(\.\d{3})+$/.test(K.value.trim()) ? K.value.replace(/\./g, '') : K.value), ok = (d >= .1 && d <= .4) || (d >= 1.2 && d <= 2.92); R.forEach((r) => r.classList.toggle('su', Math.abs(Number(r.dataset.d) - d) < 1e-6));
    A.href = base + (d > 0 ? `?diametro=${encodeURIComponent(D.value.trim())}${kg > 0 ? `&quantita=${encodeURIComponent(K.value.trim())}` : ''}` : '');
    if (!(d > 0)) { E.textContent = 'Scrivete il diametro, per esempio 0,20.'; return; } if (!ok) { E.textContent = 'Le misure standard vanno da 0,10 a 0,40 mm e da 1,20 a 2,92 mm. Per le altre chiedeteci.'; return; }
    const f = fascia(d), km = kg > 0 ? kg / kgKm(d) : 0; E.textContent = `Sezione ${tre(sezione(d))} mm², tolleranza ${f[2]}, allungamento ${f[3]}.${km ? ` ${it(kg, 0, 1)} kg sono circa ${km >= 10 ? it(Math.round(km)) : it(km, 0, 1)} km di filo.` : ''}`;
  };
  D.addEventListener('input', calcola); K.addEventListener('input', calcola); calcola();
  el.querySelector('[data-scarica]')!.addEventListener('click', () => { const t = [['Diametro mm', 'Sezione mm2', 'Peso kg/km', 'Metri per kg', 'Tolleranza', 'Allungamento'], ...R.map((r) => [...r.children].slice(0, 6).map((c) => c.textContent!.trim()))].map((r) => r.map((c) => `"${c}"`).join(';')).join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv;charset=utf-8' })); a.download = 'eltech-tabella-filo-di-rame.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
}
