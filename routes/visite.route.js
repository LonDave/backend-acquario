// import
const { Router } = require("express");                                          //-> router di express per raggruppare le rotte
const {
    allVisite,
    findById,
    createVisita,
    delVisitaById
} = require("../controllers/visite.controller");

const router = new Router();                                                    //-> montato su /api/visite in server.js

router.get("/", allVisite);                                                     //-> GET /api/visite -> elenco delle visite
router.get("/:id", findById);                                                   //-> GET /api/visite/:id -> una visita
router.post("/", createVisita);                                                 //-> POST /api/visite -> crea una visita (solo staff)
router.delete("/:id", delVisitaById);                                           //-> DELETE /api/visite/:id -> elimina una visita (solo staff)

// export
module.exports = { routerVisite: router }