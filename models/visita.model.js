// import
const { EntitySchema } = require("typeorm");                                    //-> definisce le tabelle senza classi né decorator

// schema per visita
const VisitaSchema = new EntitySchema({                                         //-> schema della tabella visite
    name: "Visita",                                                             //-> nome dell'entità usato nel codice (es. manager.count)
    tableName: "visite",                                                        //-> nome della tabella nel database
    columns: {                                                                  //-> colonne della tabella
        id: {
            type: Number,                                                       //-> intero
            primary: true,                                                      //-> chiave primaria
            generated: true                                                     //-> id autoincrementale
        },
        titolo: {
            type: String,                                                       //-> testo
            unique: true,                                                       //-> valore unico nella tabella
            nullable: false                                                     //-> campo obbligatorio
        },
        guida: {
            type: String,                                                       //-> testo
            nullable: false                                                     //-> campo obbligatorio
        },
        livello: {
            type: String,                                                       //-> testo
            nullable: false                                                     //-> campo obbligatorio
        },
        posti: {
            type: Number,                                                       //-> intero
            nullable: false                                                     //-> campo obbligatorio
        }
    },
    relations: {                                                                //-> collegamenti con le altre tabelle
        prenotazioni: {                                                         //-> relazione con le prenotazioni
            target: "Prenotazione",                                             //-> entità collegata
            type: "one-to-many",                                                //-> una riga collegata a più prenotazioni
            inverseSide: "visite"                                               //-> nome della relazione dall'altra parte (in Prenotazione)
        }
    }
});

// export
module.exports = { VisitaSchema }