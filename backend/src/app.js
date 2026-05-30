let express=require("express")
let cookieParser=require("cookie-parser");
let userRoutes=require("./routes/user.route")
let postRoutes=require("./routes/post.route")


let app = express()

app.use(express.json())

app.use(cookieParser());

app.use("/api/user/",userRoutes)
app.use("/api/post/",postRoutes)



module.exports=app