// import
const { AppDataSource } = require("../config/typeorm.conf");                    //-> connessione al database SQLite con TypeORM
const { HttpError } = require("../lib/http.error");                             //-> errore con status HTTP, gestito dal middleware centrale

const repoUtenti = () => AppDataSource.getRepository("Utente");                 //-> repository della tabella utenti
const repoVisite = () => AppDataSource.getRepository("Visita");                 //-> repository della tabella visite
const repoPrenotazioni = () => AppDataSource.getRepository("Prenotazione");     //-> repository della tabella prenotazioni

const cPrenotazione = async ({ utente_id, visita_id }) => {                     //-> crea una prenotazione: utente_id dal token, visita_id dal body
    const utenteFind = await repoUtenti().findOneBy({ id: utente_id });         //-> cerca l'utente del token
    const visitaFind = await repoVisite().findOneBy({ id: visita_id });         //-> cerca la visita da prenotare

    if (!utenteFind) {                                                          //-> utente del token non presente nel database
        throw new HttpError(400, "Utente inesistente");                         //-> 400 gestito dal middleware centrale
    };

    if (!visitaFind) {                                                          //-> visita inesistente -> 400 (non 404, come da specifica)
        throw new HttpError(400, "Visita inesistente");                         //-> 400 gestito dal middleware centrale
    };

    const giaPrenotato = await repoPrenotazioni().countBy({                     //-> prenotazioni di questo utente per questa visita
        utenti: { id: utenteFind.id },                                          //-> filtro sulla relazione con l'utente
        visite: { id: visitaFind.id }                                           //-> filtro sulla relazione con la visita
    });

    if (giaPrenotato > 0) {                                                     //-> l'utente ha già prenotato questa visita
        throw new HttpError(409, "Prenotazione già presente");                  //-> 409 conflitto
    };

    const postiOccupati = await repoPrenotazioni().countBy({                    //-> tutte le prenotazioni della visita = posti occupati
        visite: { id: visitaFind.id }                                           //-> filtro sulla relazione con la visita
    });

    if (postiOccupati >= visitaFind.posti) {                                    //-> nessun posto libero
        throw new HttpError(409, "Posti esauriti");                             //-> 409 conflitto
    };

    const prenotazione = await repoPrenotazioni().save(repoPrenotazioni().create({ utenti: utenteFind, visite: visitaFind })); //-> crea e salva la prenotazione collegando utente e visita

    return {                                                                    //-> risposta nella forma della specifica
        id: prenotazione.id,                                                    //-> id della nuova prenotazione
        utente_id: utenteFind.id,                                               //-> id dell'utente che ha prenotato
        visita_id: visitaFind.id                                                //-> id della visita prenotata
    }
};

// export
module.exports = { cPrenotazione }                                              //-> esporta il servizio per il controller