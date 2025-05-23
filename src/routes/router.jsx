import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import SignIn from "../Pages/SignIn";
import SignUp from "../Pages/SignUp";
import CreateGroup from "../Pages/CreateGroup";
import MyGroups from "../Pages/MyGroups";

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
                Component: CreateGroup
            },
            {
                path:'myGroups',
                loader:()=> fetch('http://localhost:3000/myGroups'),
                Component: MyGroups,
            }
            
        ]
    }
]);

export default router