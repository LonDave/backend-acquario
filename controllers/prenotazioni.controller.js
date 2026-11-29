// import
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso
const { erroreValidazione } = require("../lib/http.error");                     //-> errore con status HTTP, gestito dal middleware centrale
const { cPrenotazione } = require("../services/prenotazioni.service");          //-> servizio che salva la prenotazione nel database

const PrenotazioneSchema = z.object({                                           //-> schema del body per creare una prenotazione
    visita_id: z.number().int().positive()                                      //-> visita_id: intero positivo (nel JSON deve essere un numero)
}).strict();                                                                    //-> campi non previsti nel body (es. utente_id) -> errore

const createPrenotazione = async (req, res) => {                                //-> POST /api/prenotazioni (arriva dopo il middleware autentica)
    const risultato = z.safeParse(PrenotazioneSchema, req.body);                //-> valida il body senza lanciare eccezioni

    if (!risultato.success) {                                                   //-> body non valido
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    const data = await cPrenotazione({ utente_id: req.user.sub, visita_id: risultato.data.visita_id }); //-> l'utente arriva dal token (req.user.sub), mai dal body
    res.status(201).json(data);                                                 //-> 201 con la prenotazione creata { id, utente_id, visita_id }
};

// export 
module.exports = { createPrenotazione }                                         //-> esporta il controller per la rotta