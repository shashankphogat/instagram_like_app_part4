let express=require("express");
let userController=require("../controllers/user.controller")

let routes=express.Router();

routes.post("/register",userController.registerController)

routes.post("/login",userController.loginController)

module.exports=routes;