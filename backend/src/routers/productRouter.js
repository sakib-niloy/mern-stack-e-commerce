const express = require("express");
const productRouter = express.Router();


productRouter.get('/products',isLoggedIn,(req,res)=>{
    res.status(200).send({
        message: "product lists",
        products: products
    })
})


module.exports = productRouter;