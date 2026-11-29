// import
const { erroreValidazione } = require("../lib/http.error");                     //-> errore con status HTTP, gestito dal middleware centrale
const { VisiteSchemaOptional } = require("./visite.controller");                //-> schema delle visite con tutti i campi opzionali (per i filtri)
const { fVisite } = require("../services/visite.service");                      //-> elenco delle visite, ordinate per titolo, con posti_liberi
const { z } = require("zod");                                                   //-> libreria per validare i dati in ingresso

const pubController = async (req, res) => {                                     //-> GET /visite -> pagina HTML "Le visite guidate"
    const risultato = z.safeParse(VisiteSchemaOptional, req.query);             //-> valida i parametri della query string

    if (!risultato.success) {                                                   //-> query non valida (es. livello inesistente)
        throw erroreValidazione(risultato.error);                               //-> 400 { errore: "Dati non validi", dettagli: [...] }
    };

    const visite = await fVisite(risultato.data);                               //-> visite filtrate, ordinate per titolo, con posti_liberi
    res.render("visite", { visite });                                           //-> genera views/visite.ejs passando l'array delle visite
}

// export
module.exports = { pubController };                                             //-> esporta il controller per la rotta pubblica