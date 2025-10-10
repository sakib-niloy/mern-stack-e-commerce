const express = require("express");
const morgan = require('morgan');
const createError = require('http-errors');
const rateLimit = require('express-rate-limit');
const userRouter = require("./routers/userRouter");
const productRouter = require("./routers/productRouter");

const app = express();

const rateLimiter = rateLimit({
    windowMs: 1*60*1000, // 1 minute
    max:5,
    message: "Too many requests from this IP. please try again later",
});


app.use(morgan("dev"));
app.use(rateLimiter);



app.get('/',(req,res)=>{
    res.status(200).send("welcome to the website");
})

app.use('/users',userRouter);
app.use(productRouter);



//client error handling 
app.use((req, res, next) => {
    const error = createError(404, "Route not found");
    next(error);
});


app.use((err,req,res,next)=>{
    return res.status(err.status || 500).json({
        success: false,
        message: err.message
    })
});


module.exports = app;