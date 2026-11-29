// import
const { Router } = require("express");                                          //-> router di express per raggruppare le rotte
const { pubController } = require("../controllers/public.controller");          //-> controller della pagina pubblica

const router = new Router();                                                    //-> montato su / in server.js

router.get("/visite", pubController);                                           //-> GET /visite -> pagina HTML con l'elenco delle visite

// export
module.exports = { routerPub: router };                                         //-> esporta il router con il nome usato in server.js