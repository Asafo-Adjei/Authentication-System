import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Register from './components/Register'
import Login from './components/Login'
import Navbar from './components/Navbar'
import About from './components/About'
import {Routes, Route, useLocation} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoutes'
import PasswordResetRequest from './components/PasswordResetRequest'
import PasswordReset from './components/PasswordReset'

function App() {
  const location = useLocation() // This tells us what page we are on our app so we can determine what contents the various pages must show as well as how it should behave
  const noNavbar = location.pathname === '/register' || location.pathname === "/" || location.pathname.includes("password") 
  //The line above does not display the navbar if the page is a login or register page and also does not display the navbar if the url contains the word "password"

  return (
    <>
      {
        noNavbar ?

        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/request/password_reset' element={<PasswordResetRequest/>}/>
          <Route path='/password-reset/:token' element={<PasswordReset/>}/>   
        </Routes>     //the code on line 27 is the route(link) we are telling the system to go to when we request for a password reset
                                                             //This code determines that if the pages are "register" or "login", then the navbar should not be displayed there    
        :

        <Navbar
        content = {  //"content" is the props passed in the Navbar.jsx. This engulfs the routes so the contents are displayed in all the needed pages
          <Routes>
            <Route element = {<ProtectedRoute/>} >           
              <Route path='/home' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
            </Route>            
        </Routes>
        }
        />  

      }  
      
    </>
  )
}

//The pages on line 33 and 34 are placed in a protected route so they cannot be accessed without a token. This excludes the login and register page becasue those ones should be accessed even without a token

export default App


