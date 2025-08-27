const env = require("../../utils/env");

module.exports = {
  development: {
    username: env.db.user,
    password: env.db.pass,
    database: env.db.name,
    host: env.db.host,
    dialect: "mysql",
    // use_env_variable: "DATABASE_URL",
  },
  test: {
    username: env.db.user,
    password: env.db.pass,
    database: env.db.name,
    host: env.db.host,
    dialect: "mysql",
    // Tells Sequelize which database engine to talk to.
    // Sequelize supports mysql, postgres, mariadb, sqlite, mssql.
    // Under the hood it loads the right driver (e.g., mysql2 package for MySQL).
  },
  production: {
    username: env.db.user,
    password: env.db.pass,
    database: env.db.name,
    host: env.db.host,
    dialect: "mysql",
  }
};
