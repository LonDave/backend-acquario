// import
const { EntitySchema } = require("typeorm");

// schema per l'utente
const UtenteSchema = new EntitySchema({
    name: "Utente",
    tableName: "utenti",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        },
        nome: {
            type: String,
            nullable: false

        },
        email: {
            type: String,
            nullable: false,
            unique: true
        },
        ruolo: {
            type: String,
            nullable: false
        }
    },
    relations: {
        prenotazioni: {
            target: "Prenotazione",
            type: "one-to-many",
            inverseSide: "utenti"
        }
    }
});

// export
module.exports = { UtenteSchema }