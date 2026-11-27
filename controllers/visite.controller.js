// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso
const { IDSchema } = require("../lib/findOneById");                             //-> schema per validare l'id nei parametri della rotta

const livello = ["scuole", "famiglie", "adulti"];                               //-> usato da z.enum: qualsiasi altro valore -> 400

const VisiteSchema = z.object({                                                 //-> schema del body per creare una visita
    titolo: z.string().min(1, "Inserire un titolo").max(255),                   //-> titolo: stringa non vuota
    guida: z.string().min(1, "Inserire una guida").max(60),                     //-> guida: stringa non vuota
    livello: z.enum(livello),                                                   //-> livello: solo uno dei valori dell'array livello
    posti: z.coerce.number().int().min(1).max(50)                               //-> posti: convertito in numero, da 1 a 50
}).strict();                                                                    //-> campi non previsti nel body (es. id) -> errore

const VisiteSchemaOptional = VisiteSchema.partial();                            //-> partial(): ogni campo può mancare, ma se c'è viene validato
