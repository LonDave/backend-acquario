// import
const { Router } = require("express");
const { pubController } = require("../controllers/public.controller");

const router = new Router();

router.get("/visite", pubController);

// export
module.exports = { routerPub: router };