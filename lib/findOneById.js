// import
const { z } = require("zod");                                                         //-> libreria per validare i dati in ingresso

// schema zod per l'id nei parametri
const IDSchema = z.object({                                                           //-> schema per i parametri con l'id (req.params)
    id: z.coerce.number().int().positive()                                            //-> id dalla URL (stringa) convertito in numero, deve essere positivo
});

// export
module.exports = { IDSchema }