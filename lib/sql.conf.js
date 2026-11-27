// import
const { readFileSync } = require("node:fs");
const path = require("node:path");

// percorso del seed
const SEED = path.join(__dirname, "..", "seeds", "seme.sql");

async function PopolaDatabase(dataSource) {
    await dataSource.transaction(async (manager) => {
        const utenti = await manager.count("Utente");
        const visite = await manager.count("Visita");
        const prenotazioni = await manager.count("Prenotazione");

        // controllo se entità presenti nel db
        if (utenti !== 0 || visite !== 0 || prenotazioni !== 0) {
            return console.log("DB already populated");
        };

        // sql da eseguire tutto come stringa 
        const sql = readFileSync(SEED, "utf-8");

        // si prendono le istruzioni 
        const istruzioni = sql
            .split(";")
            .map((istruzione) => istruzione.trim())
            .filter(Boolean)

        // per ogni istruzione il manager esegue la query
        for (const istruzione of istruzioni) {
            await manager.query(istruzione)
        };

    });
};

// export 
module.exports = { PopolaDatabase }