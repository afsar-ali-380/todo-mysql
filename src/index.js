require("dotenv").config();
const app = require("./app");
const db = require("./db/models/index");
const env = require("./utils/env");

// Test DB connection then start Server
db.sequelize.authenticate()
    .then(() => {
        console.log("Database connected successfully");

        app.listen(env.app.port, env.app.host, () => {
            console.log(`Server running on http://${env.app.host}:${env.app.port}`);
        });
    })
    .catch((err) => {
        console.error("Unable to connect to DB:", err);
    });

