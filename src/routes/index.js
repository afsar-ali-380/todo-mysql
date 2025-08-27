const express = require("express");
const router = express.Router();

// Auth and Todo Routes
const authRoutes = require("./auth/auth.routes");
const todoRoutes = require("./todo/todo.routes");

router.use("/auth", authRoutes);
router.use("/todo", todoRoutes);

module.exports = router;
