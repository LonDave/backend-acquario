// import 
const { Router } = require("express");
const { createPrenotazione } = require("../controllers/prenotazioni.controller");
const { autentica } = require("../middleware/auth.middleware");

const router = new Router();

router.post("/", autentica, createPrenotazione);

// export 
module.exports = { routerPrenotazioni: router };