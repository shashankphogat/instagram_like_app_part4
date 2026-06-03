let mongoose=require("mongoose")

let likeSchema=mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"post",
        required:[true,"Post is required"]
    },
    username:{
        type:String,
        required:[true,"User is required"]    },
},{timestamps:true}
)

likeSchema.index({postId:1,userId:1},{unique:true})

let likeModel=mongoose.model("like", likeSchema);

module.exports=likeModel