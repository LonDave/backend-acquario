// import
const { DataSource } = require("typeorm");                                      //-> classe che gestisce la connessione al database
const path = require("node:path");                                              //-> per costruire i percorsi dei file in modo sicuro

const AppDataSource = new DataSource({                                          //-> unica connessione al db, usata in tutto il progetto
    type: "better-sqlite3",                                                     //-> driver SQLite usato da TypeORM
    database: path.join(__dirname, "..", "db", "acquario.sqlite"),              //-> file del database (escluso dal .gitignore, si ricrea all'avvio)
    entities: [                                                                 //-> schemi delle tabelle
        path.join(__dirname, "..", "models", "*.js")                            //-> carica tutti i file della cartella models
    ],
    logging: ["error"],                                                         //-> nel terminale stampa solo gli errori SQL
    synchronize: true                                                           //-> crea/aggiorna le tabelle dagli schemi all'avvio
});

// export
module.exports = { AppDataSource }                                              //-> esporta la connessione per server.js e i servizi