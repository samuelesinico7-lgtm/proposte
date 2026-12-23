// La lista dei mobili da mettere nel preventivo resta nel telefono di chi guarda: non passa da nessun server.
export interface Voce { k: string; t: string; s?: string }
const C = 'bernardi-lista'; export const leggi = (): Voce[] => { try { return JSON.parse(localStorage.getItem(C) || '[]'); } catch { return []; } };
export const conto = () => { const n = leggi().length; document.querySelectorAll<HTMLElement>('[data-conto]').forEach((e) => { e.hidden = !n; e.textContent = String(n); e.setAttribute('aria-label', n === 1 ? '1 mobile in lista' : `${n} mobili in lista`); }); };
export const scrivi = (l: Voce[]) => { try { localStorage.setItem(C, JSON.stringify(l.slice(0, 40))); } catch { /* memoria non disponibile */ } conto(); };
export const aggiungi = (v: Voce) => scrivi([...leggi().filter((x) => (x.s ?? x.t) !== (v.s ?? v.t)), v]); export const togli = (id: string) => scrivi(leggi().filter((x) => (x.s ?? x.t) !== id)); export const ce = (id: string) => leggi().some((x) => (x.s ?? x.t) === id);
