// import
const { HttpError } = require("../lib/http.error");                             //-> classe per riconoscere gli errori previsti

const CentralError = (err, req, res, next) => {                                 //-> 4 parametri: express lo riconosce come gestore degli errori
    if (err instanceof HttpError) {                                             //-> errore previsto, lanciato da noi con HttpError
        const corpo = { errore: err.message };                                  //-> corpo della risposta con il messaggio di errore

        if (err.dettagli) corpo.dettagli = err.dettagli;                        //-> aggiunge i dettagli solo se ci sono (errori di validazione)
        return res.status(err.status).json(corpo);                              //-> risponde con lo status dell'errore e il corpo in JSON
    };

    if (err.type === "entity.parse.failed") {                                   //-> JSON malformato nel body, errore generato da express.json()
        return res.status(400).json({ errore: "JSON non valido" });             //-> 400 in JSON invece della pagina di errore di Express
    };

    console.log(err);                                                           //-> errore imprevisto: lo stampa solo nel terminale del server
    res.status(500).json({ errore: "Errore interno al server" });               //-> 500 generico, senza stack trace nella risposta
};

// export
module.exports = { CentralError };                                              //-> esporta il gestore per server.js