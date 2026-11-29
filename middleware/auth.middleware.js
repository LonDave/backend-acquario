// import
const jwt = require("jsonwebtoken");
const { HttpError } = require("../lib/http.error");

const autentica = (req, res, next) => {
    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {
        throw new HttpError(401, "Token non valido");
    };

    const token = header.slice(7);

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    }
    catch {
        throw new HttpError(401, "Token non valido o scaduto");
    }

    next();
};

const soloStaff = (req, res, next) => {
    if (req.user.ruolo !== "staff") {
        throw new HttpError(403, "Accesso riservato allo staff");
    };

    next();
};

// export 
module.exports = { autentica, soloStaff }