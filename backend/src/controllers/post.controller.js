let ImageKit=require("@imagekit/nodejs")
let {toFile}=require("@imagekit/nodejs")
let postModel=require("../models/post.model")
let jwt=require("jsonwebtoken")
const { post } = require("../app")

let imagekit=new ImageKit(
    {
        privateKey:process.env.IMAGE_KIT_PRIVATE_KEY
    }

)
async function createController(req,res){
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
    const file = await imagekit.files.upload({
        file:await toFile(Buffer.from(req.file.buffer),'file'),
        fileName:"Test",
        folder:"Instagram_posts"
    })

    let postData= await postModel.create({
        caption:req.body.caption,
        image:file.url,
        userId:decoded.id
    })
    res.status(201).json({
        message:"post created successfully",
        postData
})
}

async function postDetailsController(req,res){
    let postId = req.params.id;
    let token = req.cookies.token;
    if(!token){
        return res.status(401).json("user needs to log in")
    }
    let decoded;
    try{
    decoded=jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(error){
        return res.status(403).json("invalid token")
    }

    let postData= await postModel.findOne({
        _id:postId
    })

    let userId=postData.userId;
    console.log(userId)
    console.log(decoded.id)
    if(String(userId)!==decoded.id){
        return res.status(403).json("user unauthorized");
    }
    res.status(200).json({
        postData
})
}

async function postsController(req,res){
    let token = req.cookies.token;
    if(!token){
        return res.status(401).json("user needs to log in")
    }
    let decoded;
    try{
    decoded=jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(error){
        return res.status(403).json("invalid token")
    }

    let posts= await postModel.find({
        userId:decoded.id
    })

    res.status(200).json({
        message:"posts retreived successfully",
        posts
})
}

module.exports={
    createController,
    postDetailsController,
    postsController
}