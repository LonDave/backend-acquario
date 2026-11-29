// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso

const IDSchema = z.object({                                                     //-> schema per i parametri con l'id (req.params)
    id: z.coerce.number().int().positive()                                      //-> id dalla URL (stringa) convertito in numero, deve essere positivo
}).strict();                                                                    //-> campi diversi da id nei parametri -> errore

// export
module.exports = { IDSchema }                                                   //-> esporta lo schema per i controller