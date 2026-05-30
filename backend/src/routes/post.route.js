let express=require("express");
let postController=require("../controllers/post.controller")
let multer=require("multer");
let upload=multer({storage:multer.memoryStorage()});

let routes=express.Router();

routes.post("/create",upload.single("image"),postController.createController)

routes.get("/details/:id",postController.postDetailsController)

routes.get("/",postController.postsController)

module.exports=routes;