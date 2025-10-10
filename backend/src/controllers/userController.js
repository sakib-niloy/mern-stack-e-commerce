const createError = require('http-errors');
const { users } = require('../models/userModel');


 const getUsers= ((req,res,next)=>{
   try {
     res.status(200).send({
        message: "users info",
        users: users
    })
   } catch (error) {
    next(createError);
   }
});


const getUserProfile = (req,res,next)=>{
    try {
        res.status(200).send({
        message: "users profile was returned",
        users: users
    })
    } catch (error) {
        next(createError);
    }
}

module.exports = {getUsers,getUserProfile}