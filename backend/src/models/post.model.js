let mongoose=require("mongoose")

let postSchema=mongoose.Schema({
    caption:{
        type:String,
        default:""    },
    image:{
        type:String,
        required:[true,"email is required"]    },
    userId:{
        ref:"user",
        type:mongoose.Schema.Types.ObjectId
    }
})

let postModel=mongoose.model("post",postSchema);

module.exports=postModel