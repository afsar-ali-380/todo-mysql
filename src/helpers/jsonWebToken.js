const jwt = require("jsonwebtoken");
const env = require("../utils/env");

const generateAccessToken = (payload) => {
    return jwt.sign(
        payload,
        env.jwt.accessTokenSecret,
        {
            expiresIn: env.jwt.accessTokenExpiry,
        });
};

const generateRefreshToken = (payload) => {
    return jwt.sign(
        payload,
        env.jwt.refreshTokenSecret,
        {
            expiresIn: env.jwt.refreshTokenExpiry,
        });
};

const verifyAccessToken = (token) => {
    try {
        return jwt.verify(token, env.jwt.accessTokenSecret);
    } catch (err) {
        return null;
        // return null if token is invalid/expired
    }
};

const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, env.jwt.refreshTokenSecret);
    } catch (err) {
        return null;
    }
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
};
