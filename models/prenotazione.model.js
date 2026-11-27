// import
const { EntitySchema } = require("typeorm");

// schema per la prenotazione
const PrenotazioneSchema = new EntitySchema({
    name: "Prenotazione",
    tableName: "prenotazioni",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        }
    },
    relations: {
        utenti: {
            target: "Utente",
            type: "many-to-one",
            joinColumn: {
                name: "utente_id"
            }
        },
        visite: {
            target: "Visita",
            type: "many-to-one",
            joinColumn: {
                name: "visita_id"
            }
        }
    },
    uniques: [
        {
            name: "singola_prenotazione",
            columns: ["utenti", "visite"]       //-> coppia di chiavi uniche
        }
    ]
});

// export 
module.exports = { PrenotazioneSchema }