// Crea un appuntamento per il calendario del telefono (file .ics), senza mandare dati a nessuno.
const due = (n: number) => String(n).padStart(2, '0');
export function appuntamento(titolo: string, g: Date, nota: string, ogniAnno = false) {
  const d = (x: Date) => `${x.getFullYear()}${due(x.getMonth() + 1)}${due(x.getDate())}`, dopo = new Date(g); dopo.setDate(dopo.getDate() + 1); const ora = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pneus Palladio//Promemoria//IT', 'BEGIN:VEVENT', `UID:${ora}-${d(g)}@pneuspalladio.it`, `DTSTAMP:${ora}`, `DTSTART;VALUE=DATE:${d(g)}`, `DTEND;VALUE=DATE:${d(dopo)}`, ...(ogniAnno ? ['RRULE:FREQ=YEARLY'] : []), `SUMMARY:${titolo}`, `DESCRIPTION:${nota}`, 'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${titolo}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = titolo.toLowerCase().replace(/[^a-z]+/g, '-') + '.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
