import { ANTEPRIMA } from './ambiente';
import { ditta } from './data/dati';
/** Indirizzo a cui scrivere. Nella proposta, o se manca ancora l'e-mail dell'azienda, resta senza destinatario. */
export const destinatario = ANTEPRIMA || !ditta.email.includes('@') ? '' : ditta.email;
export const posta = 'mailto:' + destinatario;
/** Numero WhatsApp: nella proposta resta vuoto, così il messaggio lo indirizza chi prova. */
export const wa = ANTEPRIMA ? '' : ((ditta as { whatsapp?: string }).whatsapp || '').replace(/\D/g, '').replace(/^3/, '393');
