let mongoose=require("mongoose")

let userSchema=mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        unique:[true,"username already present"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email already present"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        select:false
    },
    bio:String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/shashankphogat/instagram_profile_image_default.webp"
    }
})

let userModel=mongoose.model("user",userSchema);

module.exports=userModel