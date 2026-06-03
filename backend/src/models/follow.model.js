let mongoose=require("mongoose")

let followSchema=mongoose.Schema({
    follower:{
        type:String,
        required:[true,"Follower is required"]
    },
    followee:{
        type:String,
        required:[true,"Followee is required"]    },
},{timestamps:true}
)

followSchema.index({follower:1,followee:1},{unique:true})

let followModel=mongoose.model("follow",followSchema);



module.exports=followModel