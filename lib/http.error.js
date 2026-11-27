// classe che estende l'errore
class HttpError extends Error {
    constructor(status, message, dettagli) {
        super(message)
        this.name = "HttpError";
        this.status = status;
        this.dettagli = dettagli;
    };
};

// trasforma errore di zod in 400 con dettagli
const erroreValidazione = (zodError) => new HttpError(
    400,                                                                        //-> codice di errore
    "Dati non validi",                                                          //-> messaggio di errore
    zodError.issues.map((i) => ({                                               //-> per ogni errore di zod (i) crea un elemento dei dettagli
        campo: i.path.length ? i.path.join(".") : (i.keys ?? []).join(", "),    //-> nome del campo dal path; se il path è vuoto (campi non previsti) usa le chiavi in eccesso
        messaggio: i.message                                                    //-> testo dell'errore generato da zod per quel campo
    }))
);

// export 
module.exports = { HttpError, erroreValidazione }