let userModel=require("../models/user.model")
const followModel = require("../models/follow.model");

async function followController(req,res){
    let followeeUsername=req.params.followeeUsername;
    let followerUsername=req.user.username;
    let followeeData=await userModel.findOne({
        username:followeeUsername
    })
    if(!followeeData){
        return res.status(404).json({
            message:"User to follow is not present."
        })
    }
    if(followeeUsername===followerUsername){
        return res.status(403).json("User cannot follow themselves.")
    }

    let alreadyFollowing=await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })
    if(alreadyFollowing){
        return res.status(200).json({
            message:"User is already followed."
        })
    }
    await followModel.create({
        follower:followerUsername,
        followee:followeeUsername
    })
    res.status(200).json({
        message:"user followed successfully."
    })

}

async function unfollowController(req,res){
    let followeeUsername=req.params.followeeUsername;
    let followerUsername=req.user.username;
    let followeeData=await userModel.findOne({
        username:followeeUsername
    })
    if(!followeeData){
        return res.status(404).json({
            message:"User to follow is not present."
        })
    }

    if(followeeUsername===followerUsername){
        return res.status(403).json("User cannot perform this operation on themselves.")
    }

    let alreadyFollowing=await followModel.findOne({
        follower:followerUsername,
        followee:followeeUsername
    })
    if(!alreadyFollowing){
        res.status(400).json({
            message:"User not followed."
        })
    }
    let followDocumentId=alreadyFollowing._id;
    await followModel.findByIdAndDelete(
        followDocumentId
    )
    res.status(200).json({
        message:"user unfollowed successfully."
    })
}

module.exports={
    followController,
    unfollowController
}