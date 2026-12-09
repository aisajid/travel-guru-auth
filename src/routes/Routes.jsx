
import {
  createBrowserRouter,
} from "react-router";
import Root from "../layouts/Root";
import Home from "../Pages/Home/Home";
import Booking from "../Pages/Booking/Booking";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import Blog from "../Pages/Blog/Blog";
import PrivateRoute from "./PrivateRoute";



let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {
            path: "/",
            Component: Home,
            loader: async()=>await fetch('/data.json'),
        },
        {
            path: "/login",
            Component: Login,
        },
        {
            path: "/register",
            Component: Register,
        },
        {
            path: "/booking/:id",
            Component: Booking,
            loader: async()=>await fetch('/data.json'),
        },
        {
            path: "/blog",
            element: <PrivateRoute><Blog></Blog></PrivateRoute>,
            loader: async()=>await fetch('/data2.json'),
        },
    ]
  },


]);

export default router;