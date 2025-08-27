const {User} = require("../../db/models");
const pool = require("../../db/config/pool");
const {validationResult} = require("express-validator");
const asyncHandler = require("../../helpers/asyncHandler");
const {hashPassword} = require("../../helpers/bcrypt");
const { errorResponse, successResponse } = require("../../helpers/responses");

const register = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json(
            errorResponse(errors.array(), "Validation failed")
        );
    }
    // validationResult(req) → looks into the current req object and collects all errors thrown by the validation middlewares (body("...")) that ran earlier.
    
    const {email, password, fullname} = req.body;

    const findUser = await User.findOne({where: {email}});

    if(findUser){
        return res.status(400).json(
            errorResponse({}, "User already exists")
        );
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
        email,
        fullname,
        password: hashedPassword,       
    });

    // Remove password before sending response
    const { password: _, ...userWithoutPassword } = newUser.toJSON();

    return res.status(201).json(
        successResponse({user: userWithoutPassword}, "New user registered successfully")
    );

});

module.exports = register;
