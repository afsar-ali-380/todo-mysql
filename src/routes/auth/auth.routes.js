const express = require("express");
const router = express.Router();
const {registerValidation} = require("../../validations/auth.validation");
const authController = require("../../controllers/auth");

router.post("/register", registerValidation, authController.register);

router.post("/login", authController.login);

router.post("/logout", authController.logout);

module.exports = router;
