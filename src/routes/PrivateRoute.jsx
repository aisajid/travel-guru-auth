
import { useContext } from "react";
import { Navigate, useLocation } from "react-router";

import AuthContext from "../AuthContext/AuthContext";

const PrivateRoute = ({ children }) => {

    const { user, loading } = useContext(AuthContext)
    const location = useLocation();
  
    if (loading) {
        return <div className="min-h-screen w-full flex flex-col justify-center items-center">
            <span className="loading loading-spinner loading-xl"></span>
        </div>
    }
    if (user) {
        return children;
    }
    return <Navigate state={location.pathname} to='/login'></Navigate>
}
export default PrivateRoute;