const express = require("express");
const productRouter = express.Router();


const products = [
    {
        id: 1,
        name: "cpu"
    },
    {
        id: 2,
        name: "gpu"
    },
    {
        id: 3,
        name: "psu"
    }
]


const isLoggedIn = (req,res,next)=>{
    const loggedIn = true;
    if (loggedIn==true){
        console.log("user is authinticated");
        next();
    }
    else{
        res.status(401).send("forbidden");
    }
}


productRouter.get('/products',isLoggedIn,(req,res)=>{
    res.status(200).send({
        message: "product lists",
        products: products
    })
})


module.exports = productRouter;