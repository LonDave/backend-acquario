// import
const { AppDataSource } = require("../config/typeorm.conf");                    //-> connessione al database SQLite con TypeORM
const { HttpError } = require("../lib/http.error");                             //-> errore con status HTTP, gestito dal middleware centrale

const repoVisite = () => AppDataSource.getRepository("Visita");                 //-> repository della tabella visite

const conPostiLiberi = ({ prenotazioni, ...visita }) => ({                      //-> toglie l'array prenotazioni e aggiunge posti_liberi
    ...visita,                                                                  //-> copia i campi della visita (id, titolo, guida, livello, posti)
    posti_liberi: visita.posti - prenotazioni.length                            //-> posti liberi = posti meno il numero di prenotazioni
});

const fVisite = async (filtri = {}) => {                                        //-> elenco delle visite; filtri = query validata (es. { livello })
    const visite = await repoVisite().find({                                    //-> SELECT con le opzioni sotto
        where: filtri,                                                          //-> WHERE con i filtri (vuoto = tutte le visite)
        relations: { prenotazioni: true },                                      //-> carica le prenotazioni per contare i posti occupati
        order: { titolo: "ASC" }                                                //-> ordinate per titolo (A-Z)
    });
    return visite.map(conPostiLiberi);                                          //-> aggiunge posti_liberi a ogni visita
};

const fVisitaById = async (id) => {                                             //-> una visita per id
    const visita = await repoVisite().findOne({                                 //-> SELECT di una sola riga
        where: { id },                                                          //-> WHERE id = ?
        relations: { prenotazioni: true }                                       //-> carica le prenotazioni della visita
    });

    if (!visita) {                                                              //-> nessuna visita con quell'id
        throw new HttpError(404, "Visita non trovata");                         //-> 404 gestito dal middleware centrale
    };

    return conPostiLiberi(visita);                                              //-> visita con posti_liberi
};

const cVisita = async (body) => {                                               //-> crea una visita dal body validato
    const esiste = await repoVisite().findOneBy({ titolo: body.titolo });       //-> cerca una visita con lo stesso titolo

    if (esiste) {                                                               //-> titolo già usato
        throw new HttpError(409, "Visita già presente");                        //-> 409 conflitto
    };

    const salvato = await repoVisite().save(repoVisite().create(body));         //-> crea l'entità e la salva (INSERT)
    return { ...salvato, posti_liberi: salvato.posti };                         //-> visita nuova: nessuna prenotazione, tutti i posti liberi
}

const dVisitaById = async (id) => {                                             //-> elimina una visita per id
    const esiste = await repoVisite().findOneBy({ id });                        //-> controlla che la visita esista

    if (!esiste) {                                                              //-> visita non trovata
        throw new HttpError(404, "Visita non presente");                        //-> 404 gestito dal middleware centrale
    };

    return repoVisite().delete({ id });                                         //-> DELETE della visita
}

// export
module.exports = {                                                              //-> esporta i servizi per il controller
    fVisite,
    fVisitaById,
    cVisita,
    dVisitaById
}
