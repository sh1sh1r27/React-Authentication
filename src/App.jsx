import React from 'react';
import { Navigate, Route, Routes} from 'react-router-dom';
import Home from './pages/Home.jsx';
import LogIn from './components/LogIn.jsx';
import SingUp from './components/SingUp.jsx'; 
import Dashboard from './pages/Dashboard.jsx';
import ResetPass from './components/ResetPass.jsx';
import ForgetPass from './components/ForgetPass.jsx';
import { Toaster } from 'react-hot-toast';
import { useContext } from 'react';
import { AppContext } from './context/AppContext.jsx';

const App = () => {
  const {isLogged} = useContext(AppContext)
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] mt-4 sm:mt-[5vw] md:mt-[7vw] lg:mt-[9vw]'>

      <Toaster />
      <Routes >
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<LogIn/>}/>
        <Route path='/signup' element={<SingUp/>}/>
        <Route path='/resetpass' element={<ResetPass/>}/>
        <Route path='/forgetpass' element={<ForgetPass/>}/>
        <Route path='/dashboard' element={isLogged ? <Dashboard/> : <Navigate to ='/login'/> }/>
      </Routes>
    </div>
  )
}

export default App
