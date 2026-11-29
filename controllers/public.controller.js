// import
const { erroreValidazione } = require("../lib/http.error");
const { VisiteSchemaOptional } = require("./visite.controller");
const { fVisite } = require("../services/visite.service");
const { z } = require("zod");

const pubController = async (req, res) => {
    const risultato = z.safeParse(VisiteSchemaOptional, req.query);

    if (!risultato.success) {
        throw erroreValidazione(risultato.error);
    };

    const visite = await fVisite(risultato.data);
    res.render("visite", { visite });
}

// export
module.exports = { pubController };