const express = require("express");
const dotEnv = require("dotenv");
const path = require("node:path");
const { PopolaDatabase } = require("./lib/sql.conf");
const { AppDataSource } = require("./config/typeorm.conf");

dotEnv.config({
    path: path.join(__dirname, ".env")
});

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

AppDataSource.initialize()
    .then(async () => {
        await PopolaDatabase(AppDataSource);

        app.listen(PORT, () => {
            console.log(`Server live on port: ${PORT}`);
        });
    })
    .catch(err => {
        console.log(err);
        process.exit(1);
    })