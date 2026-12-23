// Prepara il messaggio con la lista. Nessun dato passa da un server: lo invia chi scrive, dalla propria posta.
import { leggi, togli } from '../lista';
export default function (el: HTMLElement) {
  const f = el as HTMLFormElement, ul = f.querySelector('[data-lista-ul]')!, vuota = f.querySelector<HTMLElement>('[data-vuota]')!, er = f.querySelector<HTMLElement>('[data-er]')!, ok = f.querySelector<HTMLElement>('[data-ok]')!, c = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
  const mostra = () => { const l = leggi(); ul.replaceChildren(...l.map((v) => { const li = document.createElement('li'), t = document.createElement('span'), b = document.createElement('b'), x = document.createElement('button'); b.textContent = v.k ? v.k + ' ' : ''; t.append(b, v.t); x.type = 'button'; x.textContent = 'Togli'; x.setAttribute('aria-label', `Togli ${v.t}`); x.onclick = () => { togli(v.s ?? v.t); mostra(); }; li.append(t, x); return li; })); vuota.hidden = !!l.length; }; mostra();
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); const n = c('nome').value.trim(), l = leggi(), m = c('msg').value.trim(), manca = !n ? 'Scrivete il vostro nome.' : !l.length && !m ? 'Aggiungete un mobile alla lista o scriveteci cosa cercate.' : ''; er.hidden = !manca; er.textContent = manca; c('nome').setAttribute('aria-invalid', String(!n)); if (manca) { (n ? c('msg') : c('nome')).focus(); return; }
    const r = ['Buongiorno,', l.length ? 'vorrei un preventivo per:' : 'vorrei un\'informazione.', ...l.map((v) => `- ${v.k ? v.k + ': ' : ''}${v.t}`)]; if (m) r.push('', m); r.push(''); if (c('dove').value.trim()) r.push('Consegna: ' + c('dove').value.trim()); if (c('tel').value.trim()) r.push('Telefono: ' + c('tel').value.trim()); r.push('', n); const t = r.join('\n');
    if (((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'copia') { try { await navigator.clipboard.writeText(t); ok.textContent = 'Testo copiato: incollatelo in un messaggio o in un\'e-mail.'; } catch { ok.textContent = 'Il telefono non permette la copia: usate il pulsante per l\'e-mail.'; } return; }
    ok.textContent = 'Si è aperta la vostra posta? Se non succede nulla, usate «Copia il testo».'; location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent('Richiesta di preventivo')}&body=${encodeURIComponent(t)}`;
  });
}
