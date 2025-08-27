const createNewTodo = require("./create.controller");
const getTodoById = require("./get.controller");
const getAllTodo = require("./gets.controller");
const deleteTodoById = require("./delete.controller");

module.exports = {
    createNewTodo,
    getTodoById,
    getAllTodo,
    deleteTodoById
};

