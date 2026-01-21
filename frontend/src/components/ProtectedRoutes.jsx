import { Outlet, Navigate } from "react-router-dom"

const ProtectedRoute = () => {
    const token = localStorage.getItem('Token')   //This is to get our token stored in local storage after it was set in "login.jsx"

    return(
        token ? <Outlet/> : <Navigate to = "/" />  //This code means if a token has been generated, it should allow to the home screen, if not, the user should be navigated to the login page
    )
}

export default ProtectedRoute