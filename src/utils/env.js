require("dotenv").config();

const env = {
    app: {
        port: process.env.APP_PORT || 8000,
        host: process.env.APP_HOST || "localhost",
    },
    db: {
        user: process.env.DB_USER || "root",
        pass: process.env.DB_PASS === "null" ? null : process.env.DB_PASS,
        name: process.env.DB_NAME || "todo_dev",
        host: process.env.DB_HOST || "127.0.0.1",
    },
    cors: {
        origin: process.env.CORS_ORIGIN || "*",
    },
    jwt: {
        accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
        accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY || "7d",
        refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
        refreshTokenExpiry: process.env.REFRESH_TOKEN_EXPIRY || "30d",
    }
};

module.exports = env;
