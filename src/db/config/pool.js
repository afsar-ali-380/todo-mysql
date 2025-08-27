const mysql = require("mysql2");
const env = require("../../utils/env");

const pool = mysql.createPool({
    host: env.db.host,
    user: env.db.user,
    password: env.db.pass,
    database: env.db.name
});

module.exports = pool.promise();

// If you want to use async/await everywhere, you may want to export a promise-based pool.

