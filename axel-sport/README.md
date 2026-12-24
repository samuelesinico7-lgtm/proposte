# Axel Sport, proposta di nuovo sito

Sito statico in italiano per la palestra di Viale dell'Industria 10, Vicenza.

- `sito-pronto/`: HTML, CSS e immagini da caricare così come sono su qualsiasi hosting con HTTPS.
- `src/`: sorgenti. Dati della palestra in `src/data/dati.ts`, corsi e orari in `src/data/corsi.ts`: cambiando lì una riga si aggiornano calendario, pagine dei corsi e modulo della prova.
- `scripts/tessuto.py`: genera la trama delle cinture.

## Comandi

    npm install
    npm run dev
    npm run build

## Prima di pubblicare

1. Sostituire tutti i testi tra parentesi quadre: prezzi, età minime, certificato medico, regolamento, prova gratuita.
2. Ricontrollare l'orario settimanale con la segreteria.
3. Sostituire i riquadri tratteggiati con le fotografie indicate. Per i minori serve l'autorizzazione dei genitori.
4. Far controllare la pagina Privacy.
