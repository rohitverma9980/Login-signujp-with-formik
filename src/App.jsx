import React from 'react'
import { Routes, Route} from 'react-router-dom';
import Signup from './Components/signup';
import Login from './Components/Login';
import Home from './home';
function App() {
  return (
    <Routes>
      <Route path='/home' element={<Home/>}/>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default App