// import 
const { Router } = require("express");                                          //-> router di express per raggruppare le rotte
const { createPrenotazione } = require("../controllers/prenotazioni.controller"); //-> controller che crea la prenotazione
const { autentica } = require("../middleware/auth.middleware");                 //-> middleware che verifica il token JWT

const router = new Router();                                                    //-> montato su /api/prenotazioni in server.js

router.post("/", autentica, createPrenotazione);                                //-> POST /api/prenotazioni -> serve un token valido (qualsiasi ruolo)

// export 
module.exports = { routerPrenotazioni: router };                                //-> esporta il router con il nome usato in server.js