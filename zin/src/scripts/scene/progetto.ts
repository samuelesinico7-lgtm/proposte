// Le scelte cambiano il mobile e preparano il testo della richiesta.
export default function (el: HTMLElement) {
  const f = el.querySelector('form')!, par = el.querySelector<HTMLElement>('.par')!, v = el.querySelector<HTMLAnchorElement>('[data-v]')!, N: Record<string, string> = { misto: 'ante e ripiani', libreria: 'libreria a giorno', armadio: 'armadio con ante' }; let m = { w: 400, l: 270, r: 150 };
  const vale = (n: string) => (f.elements.namedItem(n) as RadioNodeList).value;
  const agg = () => { v.href = `${el.dataset.contatti}?lavoro=Mobile%20su%20misura&messaggio=${encodeURIComponent(`Mobile a parete: ${N[vale('tipo')]}, ${vale('legno')}.\nLarghezza ${Math.round(m.w)} cm, altezza a sinistra ${Math.round(m.l)} cm, a destra ${Math.round(m.r)} cm.\nAltro: `)}`; };
  f.addEventListener('change', () => { par.dispatchEvent(new CustomEvent('scelta', { detail: { tipo: vale('tipo'), legno: vale('legno') } })); agg(); }); el.addEventListener('parete', (e) => { m = (e as CustomEvent).detail; agg(); }); f.addEventListener('submit', (e) => e.preventDefault()); agg();
}
