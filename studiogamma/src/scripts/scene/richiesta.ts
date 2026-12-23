// Prepara il testo della richiesta e apre la posta di chi scrive; «Copia» lo mette negli appunti.
export default function (el: HTMLElement) {
  const f = el as HTMLFormElement, ok = f.querySelector<HTMLElement>('[data-ok]')!, C = [...f.querySelectorAll<HTMLInputElement>('input:not([type=radio]):not([type=checkbox]):not([type=file]), select, textarea')];
  const q = new URLSearchParams(location.search); q.forEach((v, k) => { const c = f.elements.namedItem(k); if (c instanceof RadioNodeList) c.value = v; else if (c) (c as HTMLInputElement).value = v; });
  const err = (c: HTMLInputElement) => { const v = c.value.trim(), e = c.required && !v ? (c.dataset.manca || 'Compilate questo campo.') : c.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Controllate l\'indirizzo: manca qualcosa.' : '', s = c.closest('.campo')?.querySelector<HTMLElement>('.err'); c.setAttribute('aria-invalid', String(!!e)); if (s) s.textContent = e; return !e; };
  C.forEach((c) => c.addEventListener('blur', () => { if (c.value.trim() || c.getAttribute('aria-invalid') === 'true') err(c); }));
  C.forEach((c) => c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') err(c); }));
  f.addEventListener('submit', async (e) => { e.preventDefault(); const no = C.filter((c) => !err(c)); if (no.length) { ok.textContent = 'Manca qualcosa: guardate i campi segnati.'; no[0].focus(); return; }
    const r = f.querySelector<HTMLInputElement>('input[type=radio]:checked'), og = r?.dataset.n || f.dataset.oggetto || 'Richiesta dal sito', righe = ['Buongiorno,', '']; if (r) righe.push(og, ''); C.forEach((c) => { if (c.value.trim()) righe.push(c.tagName === 'TEXTAREA' ? '\n' + c.value.trim() + '\n' : `${c.dataset.n || c.name}: ${c.value.trim()}`); }); const t = righe.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const come = ((e as SubmitEvent).submitter as HTMLButtonElement | null)?.value, F = [...(f.querySelector<HTMLInputElement>('[data-file]')?.files || [])];
    // Con i file scelti, sul telefono si apre la condivisione: foto e testo partono insieme.
    if (F.length && come !== 'copia' && navigator.canShare?.({ files: F })) { try { await navigator.share({ files: F, text: t, title: og }); ok.textContent = 'Richiesta passata all\'app che avete scelto.'; return; } catch (x) { if ((x as Error).name === 'AbortError') { ok.textContent = 'Condivisione annullata: la richiesta è ancora qui.'; return; } } }
    const nomi = F.length ? ` Ricordate di allegare: ${F.map((x) => x.name).join(', ')}.` : '';
    if (come === 'wa') { window.open(`https://wa.me/${f.dataset.wa || ''}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); ok.textContent = 'Si è aperto WhatsApp con il messaggio pronto.' + nomi; return; }
    if (come === 'copia') { try { await navigator.clipboard.writeText(t); ok.textContent = 'Testo copiato: incollatelo in un\'e-mail o in un messaggio.'; } catch { ok.textContent = 'Il telefono non permette la copia: usate il pulsante per l\'e-mail.'; } return; }
    ok.textContent = 'Si è aperta la vostra posta? Se non succede nulla, usate «Copia il testo».' + nomi; location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent(og)}&body=${encodeURIComponent(t)}`; });
}
