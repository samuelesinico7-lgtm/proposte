import { apriStanza } from '../../pavimento/stanza';
import { base, eFuori, pavimento, stanze, type Scelta } from '../../pavimento/pavimento';
import { daCodice, inCodice, inFrase } from '../../pavimento/codice';
import { campo } from '../../pavimento/motore';
export default async function (el: HTMLElement) {
  const $ = <T extends HTMLElement>(q: string) => el.querySelector<T>(q)!, $$ = <T extends HTMLElement>(q: string) => [...el.querySelectorAll<T>(q)], cv = $<HTMLCanvasElement>('[data-tela]'), piano = $<HTMLCanvasElement>('[data-piano]'), f = $<HTMLFormElement>('[data-pannello]'), lato = innerWidth < 1000 ? 2560 : 4096; let s: Scelta = daCodice(location.hash || '#' + inCodice(base)), vista = 'stanza', giro = 0;
  const dentro = { miscela: 'bruno', bordo: 'sagomata', decoro: 'rosa' }, fuori = { miscela: 'ciottoli', bordo: 'corsie', decoro: 'stella8' }; Object.assign(eFuori(s) ? fuori : dentro, { miscela: s.miscela, bordo: s.bordo, decoro: s.decoro }); await Promise.all([document.fonts.load('60px Yesteryear')]).catch(() => {});
  const st = apriStanza(cv); if (!st) vista = 'alto'; let stanza = '';
  const dosi = $$<HTMLInputElement>('[data-dose]'); if (s.mia) dosi.forEach((d) => (d.value = String(s.mia!.find((m) => m[0] === d.dataset.dose)?.[1] ?? 0))); else [6, 3, 0, 0, 2, 0, 1, 0].forEach((v, i) => (dosi[i].value = String(v)));
  const leggiMia = () => { s.mia = dosi.map((d) => [d.dataset.dose!, Number(d.value)] as [string, number]).filter((d) => d[1] > 0); if (!s.mia.length) s.mia = [['#f2efe6', 5]]; s.fondo = f.querySelector<HTMLInputElement>('[name=fondo]:checked')?.value ?? '#d8d2c4'; const t = campo({ fondo: s.fondo, marmi: s.mia }, 'media', .3); $('[data-mia-campione]').style.background = `url(${t.toDataURL('image/jpeg', .8)}) 0 0 / 190px`; };
  leggiMia();
  function sincronizza() {
    const e = eFuori(s); for (const x of $$('[data-dentro]')) { x.hidden = e; } for (const x of $$('[data-fuori]')) x.hidden = !e; $('[data-mia]').hidden = s.miscela !== 'mia'; $('[data-nome-campo]').hidden = s.decoro !== 'nome';
    for (const i of f.querySelectorAll<HTMLInputElement>('input[type=radio]')) if (i.name in s) i.checked = String((s as any)[i.name]) === i.value; f.querySelector<HTMLInputElement>('[name=lucido]')!.value = String(s.lucido); const n = f.querySelector<HTMLInputElement>('[name=nome]')!; if (document.activeElement !== n) n.value = s.nome;
    $('[data-lucido-testo]').textContent = s.lucido > 66 ? 'lucida' : s.lucido > 33 ? 'satinata' : 'opaca'; $('[data-riepilogo]').textContent = inFrase(s); const h = '#' + inCodice(s); history.replaceState(null, '', h); const a = $<HTMLAnchorElement>('[data-richiedi]'); a.href = a.href.split('#')[0] + h;
  }
  const lucido = () => (eFuori(s) ? .12 : s.lucido / 100);
  async function stendi(subito = false) {
    const g = ++giro; sincronizza(); await new Promise((r) => setTimeout(r, 16)); if (g !== giro) return;
    if (vista === 'stanza' && st) { cv.hidden = false; piano.hidden = true; const p = pavimento(s, lato); if (stanza !== s.stanza) { await st.stanza(s.stanza); stanza = s.stanza; if (g !== giro) return; subito = true; } st.mostra(p, lucido(), subito); }
    else { const z = stanze[s.stanza], r = piano.parentElement!.getBoundingClientRect(), a = r.width / r.height, d = Math.min(devicePixelRatio || 1, 2), q = z.r * 2.1, zona: [number, number, number, number] | boolean = vista === 'vicino' ? [z.centro[0] - q * .3, z.centro[1] - (q * .5) / a, z.centro[0] + q * .7, z.centro[1] + (q * .5) / a] : true, p = pavimento(s, vista === 'vicino' ? Math.max(r.width, r.height) * d : Math.min(2400, Math.max(r.width, r.height) * d * 1.2), zona); piano.width = p.width; piano.height = p.height; piano.getContext('2d')!.drawImage(p, 0, 0); piano.classList.toggle('pieno', vista === 'vicino'); piano.hidden = false; cv.hidden = true; }
  }
  st?.misura(); await stendi(true); st?.misura(); el.classList.add('pronto'); new ResizeObserver(() => { st?.misura(); if (vista !== 'stanza') stendi(true); }).observe(cv.parentElement!);
  f.addEventListener('input', (e) => {
    const i = e.target as HTMLInputElement; if (i.dataset.dose || i.name === 'fondo') { s.miscela = 'mia'; leggiMia(); clearTimeout(at); at = setTimeout(() => stendi(), 180); return; }
    if (i.name === 'lucido') { s.lucido = Number(i.value); sincronizza(); if (vista === 'stanza') st?.lucida(lucido()); return; } if (i.name === 'nome') { s.nome = i.value; clearTimeout(at); at = setTimeout(() => stendi(), 350); return; }
    if (i.name === 'stanza') { const era = eFuori(s); Object.assign(era ? fuori : dentro, { miscela: s.miscela, bordo: s.bordo, decoro: s.decoro }); s.stanza = i.value; if (eFuori(s) !== era) Object.assign(s, eFuori(s) ? fuori : dentro); stendi(); return; }
    (s as any)[i.name] = i.value; if (i.name === 'miscela' && i.value === 'mia') leggiMia(); stendi(); if (i.name === 'miscela' && i.value === 'mia') $('[data-mia]').scrollIntoView({ block: 'center', behavior: 'smooth' });
  }); let at: ReturnType<typeof setTimeout>;
  $('[data-rimescola]').addEventListener('click', () => { s.seme = (s.seme % 9) + 1; stendi(); });
  $$('[data-vista]').forEach((b) => b.addEventListener('click', () => { vista = b.dataset.vista!; $$('[data-vista]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); if (vista === 'stanza') { cv.hidden = false; st?.misura(); } stendi(true); }));
  const tab = $$<HTMLButtonElement>('[role=tab]'), apri = (b: HTMLButtonElement, fuoco = false) => { tab.forEach((x) => { const q = x === b; x.setAttribute('aria-selected', String(q)); x.tabIndex = q ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')!)!.hidden = !q; }); if (fuoco) b.focus(); b.scrollIntoView({ inline: 'center', block: 'nearest' }); };
  tab.forEach((b, i) => { b.addEventListener('click', () => apri(b)); b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); apri(tab[(i + d + tab.length) % tab.length], true); } }); });
  $('[data-salva]').addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement, prima = b.textContent; let url: string; if (vista === 'stanza' && st) url = st.istantanea(1920, 1200); else url = piano.toDataURL('image/jpeg', .92);
    const im = new Image(); im.src = url; await im.decode(); const t = document.createElement('canvas'); t.width = im.width; t.height = im.height; const x = t.getContext('2d')!; x.drawImage(im, 0, 0); const q = t.width / 1920; x.fillStyle = '#1f1b19'; x.fillRect(0, t.height - 64 * q, t.width, 64 * q); x.fillStyle = '#fff'; x.font = `600 ${24 * q}px Hanken, sans-serif`; x.textBaseline = 'middle'; x.fillText(`Mozzo Pavimenti alla Veneziana. ${$('[data-riepilogo]').textContent} Simulazione indicativa.`, 28 * q, t.height - 31 * q, t.width - 56 * q);
    const blob = await new Promise<Blob>((r) => t.toBlob((y) => r(y!), 'image/jpeg', .92)), file = new File([blob], 'pavimento-mozzo.jpg', { type: 'image/jpeg' }); try { if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return; } } catch (er) { if ((er as Error).name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pavimento-mozzo.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); b.textContent = 'Immagine salvata'; setTimeout(() => (b.textContent = prima), 2200);
  });
  $('[data-invia]').addEventListener('click', async (e) => { const b = e.currentTarget as HTMLButtonElement, prima = b.textContent; try { await navigator.clipboard.writeText(location.href); b.textContent = 'Link copiato'; } catch { b.textContent = 'Copiatelo dalla barra'; } setTimeout(() => (b.textContent = prima), 2200); });
  addEventListener('hashchange', () => { s = daCodice(location.hash); stendi(); });
}
