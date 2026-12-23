// Il colore scelto passa alla sezione come --tubo e resta ricordato fra le pagine della visita.
export default function (el: HTMLElement) {
  const sez = el.closest<HTMLElement>('section')!, I = [...el.querySelectorAll<HTMLInputElement>('input')], n = el.querySelector('[data-nome]')!;
  const metti = (i: HTMLInputElement) => { document.documentElement.style.setProperty('--tubo', i.dataset.c!); n.textContent = i.value; try { sessionStorage.setItem('ww-colore', i.value); } catch { /* navigazione privata */ } sez.dispatchEvent(new CustomEvent('cambia', { bubbles: true })); };
  let v: string | null = null; try { v = sessionStorage.getItem('ww-colore'); } catch { /* navigazione privata */ } const p = I.find((i) => i.value === v); if (p) { p.checked = true; metti(p); }
  el.addEventListener('change', (e) => metti(e.target as HTMLInputElement));
}
