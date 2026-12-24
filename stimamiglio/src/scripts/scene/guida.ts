// Tipo di intervento, poi la taglia: le scelte finiscono nei campi del modulo.
export default function (el: HTMLElement) {
  const D = JSON.parse(el.dataset.dati!) as Record<string, string[]>, t = document.querySelector<HTMLInputElement>('#f-intervento')!, p = document.querySelector<HTMLInputElement>('#f-potenza')!, B = [...el.querySelectorAll<HTMLButtonElement>('[data-tipo]')], z = el.querySelector<HTMLElement>('[data-taglie]')!, due = el.querySelector<HTMLElement>('[data-due]')!;
  const taglia = (v: string) => { p.value = v; z.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === v))); };
  const tipo = (v: string, pot = '') => { t.value = v; B.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tipo === v))); due.hidden = false; z.replaceChildren(...D[v].map((x) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x; b.addEventListener('click', () => taglia(x)); return b; })); taglia(pot); };
  B.forEach((b) => b.addEventListener('click', () => tipo(b.dataset.tipo!)));
  const q = new URLSearchParams(location.search), v = q.get('intervento'); if (v && D[v]) tipo(v, q.get('potenza') || '');
}
