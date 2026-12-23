import { ANTEPRIMA } from './ambiente';
import { ditta } from './data/dati';
/** Indirizzo a cui scrivere. Nella proposta, o se manca ancora l'e-mail dell'azienda, resta senza destinatario. */
export const destinatario = ANTEPRIMA || !ditta.email.includes('@') ? '' : ditta.email;
export const posta = 'mailto:' + destinatario;
