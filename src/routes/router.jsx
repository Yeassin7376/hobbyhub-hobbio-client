import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import SignIn from "../Pages/SignIn";
import SignUp from "../Pages/SignUp";
import CreateGroup from "../Pages/CreateGroup";
import MyGroups from "../Pages/MyGroups";
import PrivateRouter from "../Context/PrivateRouter";
import Loading from "../Components/Loading";



const router = createBrowserRouter([
    {
        path:'/',
        Component: MainLayout,
        children:[
            {
                index:true,
                Component: Home
            },
            {
                path: '/signin',
                Component: SignIn
            },
            {
                path: '/signup',
                Component: SignUp
            },
            {
                path: '/createGroup',
                element: <PrivateRouter>
                    <CreateGroup></CreateGroup>
                </PrivateRouter>
            },
            {
                path:'myGroups',
                element: <PrivateRouter>
                    <MyGroups></MyGroups>
                </PrivateRouter>,
            }
            
        ]
    }
]);

export default router