// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso
const { IDSchema } = require("../lib/findOneById");                             //-> schema per validare l'id nei parametri della rotta

// valori ammessi per il livello
const livello = ["scuole", "famiglie", "adulti"];                               //-> usato da z.enum: qualsiasi altro valore -> 400

// schema zod per il body della visita
const VisiteSchema = z.object({                                                 //-> schema del body per creare una visita
    titolo: z.string().min(1, "Inserire un titolo").max(255),                   //-> titolo: stringa non vuota
    guida: z.string().min(1, "Inserire una guida").max(60),                     //-> guida: stringa non vuota
    livello: z.enum(livello),                                                   //-> livello: solo uno dei valori dell'array livello
    posti: z.coerce.number().int().min(1, "Numero minimo di posti uguale a 1").max(50, "Numero massimo di posti uguale a 50") //-> posti: convertito in numero, da 1 a 50
}).strict();                                                                    //-> campi non previsti nel body (es. id) -> errore

// schema con tutti i campi facoltativi
const VisiteSchemaOptional = VisiteSchema.partial();                            //-> partial(): ogni campo può mancare, ma se c'è viene validato
