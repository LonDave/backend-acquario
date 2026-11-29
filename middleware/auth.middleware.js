// import
const jwt = require("jsonwebtoken");                                            //-> libreria per verificare i token JWT
const { HttpError } = require("../lib/http.error");                             //-> errore con status HTTP, gestito dal middleware centrale

const autentica = (req, res, next) => {                                         //-> verifica il token e salva il payload in req.user
    const header = req.headers.authorization                                    //-> header Authorization (undefined se manca)

    if (!header || !header.startsWith("Bearer ")) {                             //-> header mancante o senza "Bearer "
        throw new HttpError(401, "Token non valido");                           //-> 401 gestito dal middleware centrale
    };

    const token = header.slice(7);                                              //-> toglie "Bearer " (7 caratteri) e tiene solo il token

    try {                                                                       //-> jwt.verify lancia un errore se il token non è valido
        req.user = jwt.verify(token, process.env.JWT_SECRET, 
        { algorithms: ["HS256"] });                                             //-> controlla firma e scadenza con JWT_SECRET; payload { sub, ruolo }
    }
    catch {                                                                     //-> token malformato, scaduto o firmato con un altro segreto
        throw new HttpError(401, "Token non valido o scaduto");                 //-> 401 gestito dal middleware centrale
    }

    next();                                                                     //-> token valido: passa al middleware o controller successivo
};

const soloStaff = (req, res, next) => {                                         //-> lascia passare solo lo staff (va messo dopo autentica)
    if (req.user.ruolo !== "staff") {                                           //-> ruolo letto dal payload del token
        throw new HttpError(403, "Accesso riservato allo staff");               //-> 403 per chi non è staff
    };

    next();                                                                     //-> utente staff: passa al controller
};

// export 
module.exports = { autentica, soloStaff }                                       //-> esporta i middleware per le rotte