// import
const { AppDataSource } = require("../config/typeorm.conf");
const { HttpError } = require("../lib/http.error");

const repoUtenti = () => AppDataSource.getRepository("Utente");
const repoVisite = () => AppDataSource.getRepository("Visita");
const repoPrenotazioni = () => AppDataSource.getRepository("Prenotazione");

const cPrenotazione = async ({ utente_id, visita_id }) => {
    const utenteFind = await repoUtenti().findOneBy({ id: utente_id });
    const visitaFind = await repoVisite().findOneBy({ id: visita_id });

    if (!utenteFind) {
        throw new HttpError(400, "Utente inesistente");
    };

    if (!visitaFind) {
        throw new HttpError(400, "Visita inesistente");
    };

    const giaPrenotato = await repoPrenotazioni().countBy({
        utenti: { id: utenteFind.id },
        visite: { id: visitaFind.id }
    });

    if (giaPrenotato > 0) {
        throw new HttpError(409, "Prenotazione già presente");
    };

    const postiOccupati = await repoPrenotazioni().countBy({
        visite: { id: visitaFind.id }
    });

    if (postiOccupati >= visitaFind.posti) {
        throw new HttpError(409, "Posti esauriti");
    };

    const prenotazione = await repoPrenotazioni().save(repoPrenotazioni().create({ utenti: utenteFind, visite: visitaFind }));

    return {
        id: prenotazione.id,
        utente_id: utenteFind.id,
        visita_id: visitaFind.id
    }
};

// export
module.exports = { cPrenotazione }