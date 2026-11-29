// import
const { AppDataSource } = require("../config/typeorm.conf");
const { HttpError } = require("../lib/http.error");

const repoVisite = () => AppDataSource.getRepository("Visita");

const conPostiLiberi = ({ prenotazioni, ...visita }) => ({
    ...visita,
    posti_liberi: visita.posti - prenotazioni.length
});

const fVisite = async (filtri = {}) => {
    const visite = await repoVisite().find({
        where: filtri,
        relations: { prenotazioni: true },
        order: { titolo: "ASC" }
    });
    return visite.map(conPostiLiberi);
};

const fVisitaById = async (id) => {
    const visita = await repoVisite().findOne({
        where: { id },
        relations: { prenotazioni: true }
    });

    if (!visita) {
        throw new HttpError(404, "Visita non trovata");
    };

    return conPostiLiberi(visita);
};

const cVisita = async (body) => {
    const esiste = await repoVisite().findOneBy({ titolo: body.titolo });

    if (esiste) {
        throw new HttpError(409, "Visita già presente");
    };

    const salvato = await repoVisite().save(repoVisite().create(body));
    return { ...salvato, posti_liberi: salvato.posti };
}

const dVisitaById = async (id) => {
    const esiste = await repoVisite().findOneBy({ id });

    if (!esiste) {
        throw new HttpError(404, "Visita non presente");
    };

    return repoVisite().delete({ id });
}

// export
module.exports = {
    fVisite,
    fVisitaById,
    cVisita,
    dVisitaById
}
