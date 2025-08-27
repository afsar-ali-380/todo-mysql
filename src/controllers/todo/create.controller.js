const  {Todo} = require("../../db/models");
const pool = require("../../db/config/pool");
const asyncHandler = require("../../helpers/asyncHandler");
const { errorResponse, successResponse } = require("../../helpers/responses");

const createNewTodo = asyncHandler(async (req, res) => {
    const {title} = req.body;

    if(typeof title !== "string" || !title.trim()){
        return res.status(400).json(
            errorResponse({} ,"Invalid Todo title")
        );
    }

    // const newTodo = await Todo.create({title, completed: false});
 
    // console.log(newTodo);

    const [result] = await pool.query(
        "INSERT INTO todos (title, completed) VALUES (?, ?)",
        [title, false]
    )

    console.log(result);

    // const newTodo = {
    //     id: result.insertId,
    //     title,
    //     completed: false,
    // }

    const [rows] = await pool.query(
        "SELECT * FROM todos WHERE id = ?",
        [result.insertId]
    );
    
    const newTodo = rows[0];
    
    return res.status(201).json(
        successResponse({todo: newTodo}, "New Todo created successfully")
    );

});

module.exports = createNewTodo;

