let express=require("express")
const cors=require("cors");
let cookieParser=require("cookie-parser");
let userRoutes=require("./routes/user.route")
let postRoutes=require("./routes/post.route")
let followRoutes=require("./routes/follow.route")


let app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}
));

app.use(express.json())

app.use(cookieParser());

app.use("/api/auth/",userRoutes)
app.use("/api/user/post/",postRoutes)
app.use("/api/user/",followRoutes)



module.exports=app