// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso
const { IDSchema } = require("../lib/findOneById");                             //-> schema per validare l'id nei parametri della rotta
const { HttpError } = require("../lib/http.error");
const {
    fVisite,
    fVisitaById,
    cVisita,
    dVisitaById
} = require("../services/visite.service");

const livello = ["scuole", "famiglie", "adulti"];                               //-> usato da z.enum: qualsiasi altro valore -> 400

const VisiteSchema = z.object({                                                 //-> schema del body per creare una visita
    titolo: z.string().min(1, "Inserire un titolo").max(60),                   //-> titolo: stringa non vuota
    guida: z.string().min(1, "Inserire una guida").max(60),                     //-> guida: stringa non vuota
    livello: z.enum(livello, "livello non valido"),                             //-> livello: solo uno dei valori dell'array livello
    posti: z.coerce.number().int().min(1).max(50)                               //-> posti: convertito in numero, da 1 a 50
}).strict();                                                                    //-> campi non previsti nel body (es. id) -> errore

const VisiteSchemaOptional = VisiteSchema.partial();                            //-> partial(): ogni campo può mancare, ma se c'è viene validato

const allVisite = async (req, res) => {
    const risultato = z.safeParse(VisiteSchemaOptional, req.query);

    if (!risultato.success) {
        throw new HttpError(400, "Visita non valida")
    };

    const data = await fVisite(risultato.data);
    res.status(200).json(data);
};

const findById = async (req, res) => {
    const risultato = z.safeParse(IDSchema, req.params);

    if (!risultato.success) {
        throw new HttpError(400, "ID non valido");
    };

    const data = await fVisitaById(risultato.data.id);
    res.status(200).json(data);
};

const createVisita = async (req, res) => {
    const risultato = z.safeParse(VisiteSchema, req.body);

    if (!risultato.success) {
        throw new HttpError(400, "Body errato");
    };

    const data = await cVisita(risultato.data);
    res.status(201).json(data);
};

const delVisitaById = async (req, res) => {
    const risultato = z.safeParse(IDSchema, req.params);

    if (!risultato.success) {
        throw new HttpError(400, "ID non valido");
    };

    await dVisitaById(risultato.data.id);
    res.sendStatus(204);
};


// export
module.exports = {
    allVisite,
    findById,
    createVisita,
    delVisitaById
}