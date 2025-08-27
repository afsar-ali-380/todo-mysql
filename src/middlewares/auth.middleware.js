const {User} = require("../db/models");
const {verifyAccessToken} = require("../helpers/jsonWebToken");
const asyncHandler = require("../helpers/asyncHandler");
const {errorResponse} = require("../helpers/responses");

const authVerification = asyncHandler(async (req, res, next) => {
    const token =
        req.cookies?.accessToken ||
        (req.headers?.authorization?.startsWith("Bearer ")
            ? req.headers.authorization.split(" ")[1]
            : null);

    if (!token) {
        return res.status(401).json(
            errorResponse({}, "Unauthorized request - token missing")
        );
    }

    const decoded = verifyAccessToken(token);
    if (!decoded) {
        return res.status(401).json(
            errorResponse({}, "Unauthorized request - invalid or expired token")
        );
    }

    const user = await User.findOne({ where: { id: decoded.id } });
    if (!user) {
        return res.status(401).json(
            errorResponse({}, "User not found with provided token")
        );
    }

    req.user = user;
    next();
})

module.exports = authVerification;

