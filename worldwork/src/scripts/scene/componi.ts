// Ogni scelta cambia il disegno e prepara il testo della richiesta.
export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, can = el.querySelector<HTMLElement>('.can')!, v = el.querySelector<HTMLAnchorElement>('[data-v]')!;
  const vale = (n: string) => (f.elements.namedItem(n) as RadioNodeList).value;
  function agg() {
    can.style.setProperty('--filo', vale('filo') === 'Ramato' ? '#b5622f' : '#7d878b'); can.dispatchEvent(new CustomEvent('cannula', { detail: { mm: +vale('lunghezza'), stacco: vale('punta') === 'Amovibile' ? 1.5 : 0 } }));
    v.href = `${el.dataset.contatti}?lavoro=Aspirasaliva&messaggio=${encodeURIComponent(`Aspirasaliva ${vale('colore').toLowerCase()}, ${vale('lunghezza')} mm, punta ${vale('punta').toLowerCase()}, filo ${vale('filo').toLowerCase()}, sacchetti da ${vale('sacchetto')}.\nQuantità: `)}`;
  }
  f.addEventListener('change', agg); el.addEventListener('cambia', agg); f.addEventListener('submit', (e) => e.preventDefault()); setTimeout(agg, 60);
}
