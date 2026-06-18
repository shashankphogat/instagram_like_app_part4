import './features/shared/global.scss';
import {RouterProvider} from "react-router" 
import router from "./app.routes"
import UserProvider from './features/auth/auth.context';
import { PostContextProvider } from './features/posts/post.context';

function App() {

  return (
    <UserProvider>
      <PostContextProvider>
   <RouterProvider router={router}/>
   </PostContextProvider>
   </UserProvider>
  )
}

export default App
