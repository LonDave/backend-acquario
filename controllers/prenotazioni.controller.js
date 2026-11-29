// import
const { z } = require("zod");
const { HttpError } = require("../lib/http.error");
const { cPrenotazione } = require("../services/prenotazioni.service");

const PrenotazioneSchema = z.object({
    visita_id: z.number().int().positive()
}).strict();

const createPrenotazione = async (req, res) => {
    const risultato = z.safeParse(PrenotazioneSchema, req.body);

    if (!risultato.success) {
        throw new HttpError(400, "Body non valido");
    };

    const data = await cPrenotazione({ utente_id: req.user.sub, visita_id: risultato.data.visita_id });
    res.status(201).json(data);
};

// export 
module.exports = { createPrenotazione }