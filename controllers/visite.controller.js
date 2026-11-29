// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso
const { IDSchema } = require("../lib/findOneById");                             //-> schema per validare l'id nei parametri della rotta
const { erroreValidazione } = require("../lib/http.error");                     //-> errore con status HTTP, gestito dal middleware centrale
const {
    fVisite,                                                                    //-> elenco delle visite, ordinate per titolo
    fVisitaById,                                                                //-> una visita per id, con posti_liberi
    cVisita,                                                                    //-> crea una nuova visita
    dVisitaById                                                                 //-> elimina una visita per id
} = require("../services/visite.service");                                      //-> servizio con le query sulle visite

const livello = ["scuole", "famiglie", "adulti"];                               //-> usato da z.enum: qualsiasi altro valore -> 400

const VisiteSchema = z.object({                                                 //-> schema del body per creare una visita
    titolo: z.string().min(1, "Inserire un titolo").max(60),                    //-> titolo: stringa non vuota
    guida: z.string().min(1, "Inserire una guida").max(60),                     //-> guida: stringa non vuota
    livello: z.enum(livello, "livello non valido"),                             //-> livello: solo uno dei valori dell'array livello
    posti: z.coerce.number().int().min(1).max(50)                               //-> posti: convertito in numero, da 1 a 50
}).strict();                                                                    //-> campi non previsti nel body (es. id) -> errore

const VisiteSchemaOptional = VisiteSchema.partial();                            //-> partial(): ogni campo può mancare, ma se c'è viene validato

const allVisite = async (req, res) => {                                         //-> GET /api/visite (filtro opzionale ?livello=)
    const risultato = z.safeParse(VisiteSchemaOptional, req.query);             //-> valida i parametri della query string

    if (!risultato.success) {                                                   //-> query non valida (es. livello inesistente)
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    const data = await fVisite(risultato.data);                                 //-> visite filtrate, ordinate per titolo, con posti_liberi
    res.status(200).json(data);                                                 //-> 200 con l'array delle visite
};

const findById = async (req, res) => {                                          //-> GET /api/visite/:id
    const risultato = z.safeParse(IDSchema, req.params);                        //-> valida l'id della URL

    if (!risultato.success) {                                                   //-> id non valido (es. "abc")
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    const data = await fVisitaById(risultato.data.id);                          //-> visita con posti_liberi (404 dal servizio se non esiste)
    res.status(200).json(data);                                                 //-> 200 con la visita
};

const createVisita = async (req, res) => {                                      //-> POST /api/visite (solo staff)
    const risultato = z.safeParse(VisiteSchema, req.body);                      //-> valida il body con lo schema completo

    if (!risultato.success) {                                                   //-> body non valido
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    const data = await cVisita(risultato.data);                                 //-> salva la visita (409 dal servizio se il titolo esiste già)
    res.location("/api/visite/" + data.id).status(201).json(data);              //-> header Location con l'URL della nuova risorsa + 201 con la visita creata
};

const delVisitaById = async (req, res) => {                                     //-> DELETE /api/visite/:id (solo staff)
    const risultato = z.safeParse(IDSchema, req.params);                        //-> valida l'id della URL

    if (!risultato.success) {                                                   //-> id non valido
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    await dVisitaById(risultato.data.id);                                       //-> elimina la visita (404 dal servizio se non esiste)
    res.sendStatus(204);                                                        //-> 204: risposta senza contenuto
};


// export
module.exports = {                                                              //-> esporta i controller per le rotte
    allVisite,
    findById,
    createVisita,
    delVisitaById,
    VisiteSchemaOptional                                                        //-> usato anche da public.controller per validare la query
}