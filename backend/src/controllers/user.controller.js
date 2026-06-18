let userModel=require("../models/user.model")
let bcrypt=require("bcrypt");
let jwt=require("jsonwebtoken");

async function registerController(req,res){
    let {username,email,password,bio,profileImage}=req.body;
    let userData=await userModel.findOne({
        $or:[
            {email},
            {username}
        ]
    })
    if(userData){
        return res.status(409).json({
            message:"user already present with this"+ userData.username===username?
            "username":"email"
    })}
    hash=await bcrypt.hash(password,10);
    let data=await userModel.create({
        username,
        password:hash,
        email,
        bio,
        profileImage
    })
    let token=jwt.sign({
        id:data._id,
        username:data.username
    },process.env.JWT_SECRET,{
        expiresIn:"1d"
    });
    res.cookie("token",token);
    res.status(201).json({
        message:"user registered successfully",
        data
    })
}

async function loginController(req,res){
    let {username,email,password}=req.body;
    
    let data=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    }).select("+password");
    if(!data){
        return res.status(409).json("user needs to register")
    }
    let passwordCorrect=await bcrypt.compare(password,data.password);
    if(!passwordCorrect){
         return res.status(401).json("invalid password")
    }
    let token=jwt.sign({
            id:data._id,
            username:data.username
        },process.env.JWT_SECRET,
    {
        expiresIn:"1d"
    })
    res.cookie("token",token);
    res.status(200).json("user logged in")
}

module.exports={
    registerController,
    loginController
}