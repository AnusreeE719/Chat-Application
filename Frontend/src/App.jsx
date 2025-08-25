import React from 'react'
import LogIn from './pages/login/LogIn'
import SignUp from './pages/signup/SignUp'
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuthContext } from "./context/AuthContext.jsx";
import Home from './pages/home/Home';
import { Toaster } from 'react-hot-toast';

const App = () => {
  const { authUser } = useAuthContext();
  return (
  <div className='p-4 h-screen flex items-center justify-center'>
     <Routes>
				<Route path='/' element={authUser ? <Home /> : <Navigate to={"/login"} />} />
        {/* <Route path='/' element={<Home />} /> */}
				<Route path='/login' element={authUser ? <Navigate to='/' /> : <LogIn />} />
				<Route path='/signup' element={authUser ? <Navigate to='/' /> : <SignUp />} />
			</Routes>
      <Toaster />
  </div>
  )
}

export default App
