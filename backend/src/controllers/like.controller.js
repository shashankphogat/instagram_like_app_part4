let userModel=require("../models/user.model")
const followModel = require("../models/follow.model");
const postModel = require("../models/post.model");
const likeModel = require("../models/like.model");

async function likeController(req,res){
    let postId=req.params.postId;
    let username=req.user.username;
    let postPresent=await postModel.findOne({
        _id:postId
    })
    if(!postPresent){
        return res.status(404).json({
            message:"Post to be liked is not present."
        })
    }

    let alreadyLiked=await likeModel.findOne({
        postId:postId,
        username:username
    })
    if(alreadyLiked){
        return res.status(200).json({
            message:"User is already liking the post."
        })
    }
    await likeModel.create({
        postId:postId,
        username:username
    })
    res.status(200).json({
        message:"user liked the post successfully."
    })

}


module.exports={
    likeController
}