// import
const { readFileSync } = require("node:fs");                                    //-> per leggere il file seme.sql
const path = require("node:path");                                              //-> per costruire i percorsi dei file in modo sicuro

// percorso del seed
const SEED = path.join(__dirname, "..", "seeds", "seme.sql");                   //-> percorso assoluto di seme.sql

async function PopolaDatabase(dataSource) {                                     //-> riceve la connessione già inizializzata
    await dataSource.transaction(async (manager) => {                           //-> tutto in una transazione: o entrano tutti i dati o nessuno
        const utenti = await manager.count("Utente");                           //-> numero di utenti presenti
        const visite = await manager.count("Visita");                           //-> numero di visite presenti
        const prenotazioni = await manager.count("Prenotazione");               //-> numero di prenotazioni presenti

        // controllo se entità presenti nel db
        if (utenti !== 0 || visite !== 0 || prenotazioni !== 0) {               //-> se c'è già qualcosa non inserisce di nuovo il seme
            return console.log("DB already populated");                         //-> esce dalla transazione senza fare nulla
        };

        // sql da eseguire tutto come stringa 
        const sql = readFileSync(SEED, "utf-8");                                //-> contenuto di seme.sql come testo

        // si prendono le istruzioni 
        const istruzioni = sql
            .split(";")                                                         //-> divide il testo a ogni punto e virgola
            .map((istruzione) => istruzione.trim())                             //-> toglie spazi e a capo all'inizio e alla fine
            .filter(Boolean)                                                    //-> scarta le stringhe vuote (es. dopo l'ultimo ;)

        // per ogni istruzione il manager esegue la query
        for (const istruzione of istruzioni) {                                  //-> le istruzioni vanno eseguite in ordine
            await manager.query(istruzione)                                     //-> esegue l'INSERT dentro la transazione
        };

    });
};

// export 
module.exports = { PopolaDatabase }