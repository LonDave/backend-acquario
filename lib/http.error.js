
class HttpError extends Error {                                                 //-> errore con status HTTP, lanciato da rotte e servizi
    constructor(status, message, dettagli) {                                    //-> status code, testo per il campo errore, dettagli opzionali
        super(message)                                                          //-> passa il messaggio al costruttore di Error (diventa err.message)
        this.name = "HttpError";                                                //-> nome dell'errore, utile nei log
        this.status = status;                                                   //-> status code HTTP da restituire (es. 400, 404, 409)
        this.dettagli = dettagli;                                               //-> dettagli opzionali (solo per gli errori di validazione)
    };
};

const erroreValidazione = (zodError) => new HttpError(                          //-> riceve l'errore di zod e restituisce un HttpError
    400,                                                                        //-> codice di errore
    "Dati non validi",                                                          //-> messaggio di errore
    zodError.issues.map((i) => ({                                               //-> per ogni errore di zod (i) crea un elemento dei dettagli
        campo: i.path.length ? i.path.join(".") : (i.keys ?? []).join(", "),    //-> nome del campo dal path; se il path è vuoto (campi non previsti) usa le chiavi in eccesso
        messaggio: i.message                                                    //-> testo dell'errore generato da zod per quel campo
    }))
);

// export 
module.exports = { HttpError, erroreValidazione }                               //-> esporta la classe e la funzione per controller e servizi