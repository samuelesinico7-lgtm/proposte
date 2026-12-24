// Campionario: i campioni segnati finiscono nel testo della richiesta.
export default (el: HTMLElement) => {
  const giu = el.querySelector<HTMLElement>('[data-giu]')!, conto = el.querySelector('[data-conto]')!, vai = el.querySelector<HTMLAnchorElement>('[data-vai]')!, base = vai.href.split('?')[0];
  const scrivi = () => {
    const v = [...el.querySelectorAll<HTMLInputElement>('input:checked')].map((i) => i.value);
    giu.hidden = !v.length; conto.textContent = v.length === 1 ? '1 campione scelto' : `${v.length} campioni scelti`;
    vai.href = `${base}?lavorazione=Campionario+smalti&messaggio=${encodeURIComponent(`Vorrei ricevere questi campioni di smalto: ${v.join(', ')}.`)}`;
  };
  el.addEventListener('change', scrivi); el.addEventListener('submit', (e) => { e.preventDefault(); location.href = vai.href; }); scrivi();
};
