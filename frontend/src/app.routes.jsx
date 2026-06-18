import {createBrowserRouter} from "react-router";
import Login from "./features/auth/pages/login";
import Registration from "./features/auth/pages/registration";
import Feed from "./features/posts/pages/Feed";

let routes=createBrowserRouter(
    [
        {
            path:"/login",
            element:<Login/>
        },
        {
            path:"/register",
            element:<Registration/>
        },
        {
            path:"/",
            element:<Feed/>
        }
    ]
)

export default routes