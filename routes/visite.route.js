// import
const { Router } = require("express");                                          //-> router di express per raggruppare le rotte
const {
    allVisite,                                                                  //-> GET elenco delle visite
    findById,                                                                   //-> GET una visita
    createVisita,                                                               //-> POST crea una visita
    delVisitaById                                                               //-> DELETE elimina una visita
} = require("../controllers/visite.controller");                                //-> controller delle visite
const {
    autentica,                                                                  //-> verifica il token JWT (401 se manca o non è valido)
    soloStaff                                                                   //-> controlla il ruolo staff (403 per i clienti)
} = require("../middleware/auth.middleware");                                   //-> middleware di autenticazione e ruoli

const router = new Router();                                                    //-> montato su /api/visite in server.js

router.get("/", allVisite);                                                     //-> GET /api/visite -> elenco delle visite
router.get("/:id", findById);                                                   //-> GET /api/visite/:id -> una visita
router.post("/", autentica, soloStaff, createVisita);                           //-> POST /api/visite -> crea una visita (solo staff)
router.delete("/:id", autentica, soloStaff, delVisitaById);                     //-> DELETE /api/visite/:id -> elimina una visita (solo staff)

// export
module.exports = { routerVisite: router }                                       //-> esporta il router con il nome usato in server.js