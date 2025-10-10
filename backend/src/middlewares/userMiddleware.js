
const isLoggedIn = (req,res,next)=>{
    const login = true;
    if(login==true){
        console.log("login successful");
        next();
    }
    else{
        return res.status(401).send("User unauthorized");
    }    
};