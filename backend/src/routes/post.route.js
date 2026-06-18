let express=require("express");
let postController=require("../controllers/post.controller")
let multer=require("multer");
let upload=multer({storage:multer.memoryStorage()});
let identifyUser=require("../middlewares/auth.middleware")
let likeController=require("../controllers/like.controller")

let routes=express.Router();

routes.post("/create",upload.single("image"),identifyUser,postController.createController)

routes.get("/details/:id",identifyUser,postController.postDetailsController)

routes.get("/",identifyUser,postController.postsController)

routes.post("/like/:postId",identifyUser,likeController.likeController)

routes.get("/feedPosts",identifyUser,postController.feedPostsController)

module.exports=routes;