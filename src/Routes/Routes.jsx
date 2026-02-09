import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Installation from "../Pages/Installation";
import Apps from "../Pages/Apps";
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout/>,
    children:[
        {
            index:true,
            element:<Home/>,
        },
        {
          path:'/installation',
          element:<Installation/>
        },
        {
          path:'/apps',
          element:<Apps/>
        }
    ]
  },
]);
export default router;