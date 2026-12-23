// Compone il messaggio e apre la posta di chi scrive: nessun dato passa da un server.
export default function (el: HTMLElement) {
  const f = el as HTMLFormElement, er = f.querySelector<HTMLElement>('[data-er]')!, ok = f.querySelector<HTMLElement>('[data-ok]')!, c = (n: string) => f.elements.namedItem(n) as HTMLInputElement, v = (n: string) => c(n).value.trim();
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); const M: [string, string][] = [['msg', 'Scrivete in due righe cosa succede.'], ['nome', 'Scrivete il vostro nome.']], manca = M.filter(([n]) => !v(n)); M.forEach(([n]) => c(n).setAttribute('aria-invalid', String(!v(n)))); er.hidden = !manca.length; er.textContent = manca.map((m) => m[1]).join(' '); if (manca.length) { c(manca[0][0]).focus(); return; }
    const r = ['Buongiorno,', v('msg'), '', `Scrivo per: ${v('chi').toLowerCase()}`]; if (v('cosa')) r.push('Argomento: ' + v('cosa')); if (v('dove')) r.push('Edificio: ' + v('dove')); if (v('comune')) r.push('Comune: ' + v('comune')); if (v('tel')) r.push('Telefono: ' + v('tel')); r.push('', v('nome')); const t = r.join('\n');
    if (((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'copia') { try { await navigator.clipboard.writeText(t); ok.textContent = 'Testo copiato: incollatelo in un messaggio o in un\'e-mail.'; } catch { ok.textContent = 'Il telefono non permette la copia: usate il pulsante per l\'e-mail.'; } return; }
    ok.textContent = 'Si è aperta la vostra posta? Se non succede nulla, usate «Copia il testo».'; location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent('Richiesta' + (v('comune') ? ' da ' + v('comune') : ''))}&body=${encodeURIComponent(t)}`;
  });
}
