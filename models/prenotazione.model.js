// import
const { EntitySchema } = require("typeorm");                                    //-> definisce le tabelle senza classi né decorator

const PrenotazioneSchema = new EntitySchema({                                   //-> schema della tabella prenotazioni
    name: "Prenotazione",                                                       //-> nome dell'entità usato nel codice (es. manager.count)
    tableName: "prenotazioni",                                                  //-> nome della tabella nel database
    columns: {                                                                  //-> colonne della tabella
        id: {                                                                   //-> colonna id
            type: Number,                                                       //-> intero
            primary: true,                                                      //-> chiave primaria
            generated: true                                                     //-> id autoincrementale
        }
    },
    relations: {                                                                //-> collegamenti con le altre tabelle
        utenti: {                                                               //-> relazione con l'utente che prenota
            target: "Utente",                                                   //-> entità collegata
            type: "many-to-one",                                                //-> più prenotazioni per uno stesso utente/visita
            joinColumn: {                                                       //-> colonna con la chiave esterna
                name: "utente_id"                                               //-> chiave esterna verso utenti
            }
        },
        visite: {                                                               //-> relazione con la visita prenotata
            target: "Visita",                                                   //-> entità collegata
            type: "many-to-one",                                                //-> più prenotazioni per uno stesso utente/visita
            joinColumn: {                                                       //-> colonna con la chiave esterna
                name: "visita_id"                                               //-> chiave esterna verso visite
            }
        }
    },
    uniques: [                                                                  //-> vincoli di unicità su più colonne
        {
            name: "singola_prenotazione",                                       //-> nome del vincolo: un utente non prenota due volte la stessa visita
            columns: ["utenti", "visite"]                                       //-> coppia di chiavi uniche
        }
    ]
});

// export 
module.exports = { PrenotazioneSchema }                                         //-> esporta lo schema (caricato da TypeORM tramite entities)