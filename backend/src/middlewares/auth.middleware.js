let jwt=require("jsonwebtoken");

async function identifyUser(req,res,next){
 let token = req.cookies.token;
    if(!token){
        return res.status(401).json("user needs to log in")
    }
    let decoded;
    try{
    decoded=jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(error){
        return res.status(403).json("user not authorized")
    }
    req.user=decoded;
    next();
}

module.exports=identifyUser