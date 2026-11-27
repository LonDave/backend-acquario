// import
const { DataSource } = require("typeorm");
const path = require("node:path");


// conf per typeorm
const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: path.join(__dirname, "..", "db", "acquario.sqlite"),
    entities: [
        path.join(__dirname, "..", "models", "*.js")
    ],
    logging: ["error"],
    synchronize: true
});

// export
module.exports = { AppDataSource }