// import
const express = require("express");                                             //-> framework per il server e le rotte
const cors = require("cors");                                                   //-> libreria per abilitare il CORS (richieste dal browser da altre origini)
const dotEnv = require("dotenv");                                               //-> legge le variabili d'ambiente dal file .env
const path = require("node:path");                                              //-> per costruire i percorsi dei file in modo sicuro
const { PopolaDatabase } = require("./lib/sql.conf");                           //-> funzione che inserisce i dati di seme.sql se le tabelle sono vuote
const { AppDataSource } = require("./config/typeorm.conf");                     //-> connessione al database SQLite con TypeORM
const { CentralError } = require("./middleware/centralError.middleware");       //-> gestore centralizzato degli errori
const { routerVisite } = require("./routes/visite.route");                      //-> rotte delle visite
const { routerPrenotazioni } = require("./routes/prenotazioni.route");          //-> rotte delle prenotazioni
const { routerPub } = require("./routes/public.route");                         //-> rotte della pagina pubblica (EJS)

dotEnv.config({                                                                 //-> carica le variabili del .env in process.env
    path: path.join(__dirname, ".env")                                          //-> percorso del .env nella cartella del progetto
});

const app = express();                                                          //-> crea l'applicazione express
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;                //-> porta dal .env, altrimenti 3000

app.disable("x-powered-by");                                                    //-> toglie l'header X-Powered-By (non rivela che il server usa Express)
app.set("view engine", "ejs");                                                  //-> motore dei template per le pagine: EJS
app.set("views", path.join(__dirname, "views"));                                //-> cartella con i file .ejs

AppDataSource.initialize()                                                      //-> apre il database e crea le tabelle se non esistono
    .then(async () => {                                                         //-> database pronto: configura e avvia il server
        await PopolaDatabase(AppDataSource);                                    //-> carica i dati di esempio prima di accettare richieste

        app.use(cors({ origin: ["http://localhost:5173"] }));                   //-> CORS: il browser accetta le risposte solo dal frontend su localhost:5173
        app.use(express.static(path.join(__dirname, "public")));                //-> serve i file statici di public/ (es. /stile.css)
        app.use(express.json());                                                //-> legge il body JSON delle richieste in req.body

        app.use("/", routerPub);                                                //-> monta la pagina pubblica sotto /
        
        app.use("/api/visite", routerVisite);                                   //-> monta le rotte delle visite sotto /api/visite
        app.use("/api/prenotazioni", routerPrenotazioni);                       //-> monta le rotte delle prenotazioni sotto /api/prenotazioni

        app.use("/api", (req, res) =>                                           //-> rotte /api/... non gestite dai router: va dopo i router
            res.status(404).json({ errore: "Risorsa non trovata" })             //-> 404 in JSON con il campo errore
        );

        app.use(CentralError);                                                  //-> gestore degli errori: deve restare l'ultimo app.use, dopo le rotte

        app.listen(PORT, () => {                                                //-> avvia il server solo quando il database è pronto
            console.log(`Server live on port: ${PORT}`);                        //-> messaggio di avvio nel terminale
        });
    })
    .catch(err => {                                                             //-> se il database non parte, il server non si avvia
        console.log(err);                                                       //-> stampa l'errore nel terminale
        process.exit(1);                                                        //-> termina il processo con codice di errore
    })