// import
const { EntitySchema } = require("typeorm");                                    //-> definisce le tabelle senza classi né decorator

const UtenteSchema = new EntitySchema({                                         //-> schema della tabella utenti
    name: "Utente",                                                             //-> nome dell'entità usato nel codice (es. manager.count)
    tableName: "utenti",                                                        //-> nome della tabella nel database
    columns: {                                                                  //-> colonne della tabella
        id: {                                                                   //-> colonna id
            type: Number,                                                       //-> intero
            primary: true,                                                      //-> chiave primaria
            generated: true                                                     //-> id autoincrementale
        },
        nome: {                                                                 //-> colonna nome
            type: String,                                                       //-> testo
            nullable: false                                                     //-> campo obbligatorio

        },
        email: {                                                                //-> colonna email
            type: String,                                                       //-> testo
            nullable: false,                                                    //-> campo obbligatorio
            unique: true                                                        //-> valore unico nella tabella
        },
        ruolo: {                                                                //-> colonna ruolo
            type: String,                                                       //-> testo
            nullable: false                                                     //-> campo obbligatorio
        }
    },
    relations: {                                                                //-> collegamenti con le altre tabelle
        prenotazioni: {                                                         //-> relazione con le prenotazioni
            target: "Prenotazione",                                             //-> entità collegata
            type: "one-to-many",                                                //-> una riga collegata a più prenotazioni
            inverseSide: "utenti"                                               //-> nome della relazione dall'altra parte (in Prenotazione)
        }
    }
});

// export
module.exports = { UtenteSchema }                                               //-> esporta lo schema (caricato da TypeORM tramite entities)