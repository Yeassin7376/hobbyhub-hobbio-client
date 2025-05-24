import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import SignIn from "../Pages/SignIn";
import SignUp from "../Pages/SignUp";
import CreateGroup from "../Pages/CreateGroup";
import MyGroups from "../Pages/MyGroups";
import PrivateRouter from "../Context/PrivateRouter";
import Loading from "../Components/Loading";
import UpdateGroup from "../Pages/UpdateGroup";
import AllGroups from "../Pages/AllGroups";
import GroupDetails from "../Pages/GroupDetails";
import ErrorPage from "../Pages/ErrorPage";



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
                path:'groups',
                loader: ()=> fetch('https://b11a10-hobbyhub-server.vercel.app/groups'),
                element:<AllGroups></AllGroups>,
                hydrateFallbackElement: <Loading></Loading>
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
            },
            {
                path: 'updateGroup/:id',
                loader:({params})=> fetch(`https://b11a10-hobbyhub-server.vercel.app/group/${params.id}`),
                element: <PrivateRouter>
                    <UpdateGroup></UpdateGroup>
                </PrivateRouter>,
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: 'group/:id',
                loader: ({params}) => fetch(`https://b11a10-hobbyhub-server.vercel.app/group/${params.id}`),
                element: <PrivateRouter>
                    <GroupDetails></GroupDetails>
                </PrivateRouter>,
                hydrateFallbackElement:<Loading></Loading>
            },
            {
                path: '*',
                Component: ErrorPage,
                
            }
            
        ]
    }
]);

export default router