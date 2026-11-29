// import 
const { Router } = require("express");
const { createPrenotazione } = require("../controllers/prenotazioni.controller");

const router = new Router();

router.post("/", createPrenotazione);

// export 
module.exports = { routerPrenotazioni: router };