const {Todo} = require("../../db/models");
const pool = require("../../db/config/pool");
const asyncHandler = require("../../helpers/asyncHandler");
const { successResponse } = require("../../helpers/responses");

const getAllTodo = asyncHandler(async (req, res) => {
    const result = await pool.query("SELECT * FROM todos")
    // result === [rows, fields]
    // rows → The actual data returned from MySQL (array of objects).
    // fields → Metadata about the columns (column names, types, etc).

    console.log(result);

    const[rows, fields] = result;

    res.status(200).json(successResponse
        ({todos: rows}, "All Todos fetched successfully")
    );
})

module.exports = getAllTodo;
