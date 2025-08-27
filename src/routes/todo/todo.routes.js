const express = require("express");
const router = express.Router()
const todoController = require("../../controllers/todo");

router.post("/create", todoController.createNewTodo);

router.get("/get/:id", todoController.getTodoById);

router.get("/get-all", todoController.getAllTodo);

module.exports = router;
