let express=require("express");
let identifyUser=require("../middlewares/auth.middleware");
const followController  = require("../controllers/follow.controller");

let routes=express.Router();

routes.post("/follow/:followeeUsername",identifyUser,followController.followController)

routes.post("/unfollow/:followeeUsername",identifyUser,followController.unfollowController)


module.exports=routes;