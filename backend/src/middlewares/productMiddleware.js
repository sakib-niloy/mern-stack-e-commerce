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
