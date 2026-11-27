// import
const { EntitySchema } = require("typeorm");

// schema per visita
const VisitaSchema = new EntitySchema({
    name: "Visita",
    tableName: "visite",
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true
        },
        titolo: {
            type: String,
            unique: true,
            nullable: false
        },
        guida: {
            type: String,
            nullable: false
        },
        livello: {
            type: String,
            nullable: false
        },
        posti: {
            type: Number,
            nullable: false
        }
    },
    relations: {
        prenotazioni: {
            target: "Prenotazione",
            type: "one-to-many",
            inverseSide: "visite"
        }
    }
});

// export
module.exports = { VisitaSchema }