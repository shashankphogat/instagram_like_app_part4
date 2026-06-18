let ImageKit=require("@imagekit/nodejs")
let {toFile}=require("@imagekit/nodejs")
let postModel=require("../models/post.model")
let likeModel=require("../models/like.model")

let imagekit=new ImageKit(
    {
        privateKey:process.env.IMAGE_KIT_PRIVATE_KEY
    }

)
async function createController(req,res){
    
    const file = await imagekit.files.upload({
        file:await toFile(Buffer.from(req.file.buffer),'file'),
        fileName:"Test",
        folder:"Instagram_posts"
    })

    let postData= await postModel.create({
        caption:req.body.caption,
        image:file.url,
        userId:req.user.id
    })
    res.status(201).json({
        message:"post created successfully",
        postData
})
}

async function postDetailsController(req,res){
    let postId = req.params.id;

    let postData= await postModel.findOne({
        _id:postId
    })

    let userId=postData.userId;
    if(String(userId)!==req.user.id){
        return res.status(403).json("user unauthorized");
    }
    res.status(200).json({
        postData
})
}

async function postsController(req,res){

    let posts= await postModel.find({
        userId:req.user.id
    })

    res.status(200).json({
        message:"posts retreived successfully",
        posts
})
}

async function feedPostsController(req,res){

    let feedPosts= await postModel.find().populate("userId").lean();

    let posts=await Promise.all(feedPosts.map(async (post)=>{
        let isLiked=await likeModel.findOne({
            username:req.user.username,
            postId:post._id
        })
        post.isLiked=Boolean(isLiked);
        return post
    }))


    res.status(200).json({
        message:"posts retreived successfully",
        posts
})
}

module.exports={
    createController,
    postDetailsController,
    postsController,
    feedPostsController
}