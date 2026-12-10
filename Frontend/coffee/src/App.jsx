import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Reservation from './components/Reservation'
import AdminLogin from './components/admin/AdminLogin'
import AdminDashboard from './components/admin/AdminDashboard'

function App() {
  

  return (
    <>
    <Router>
     <Navbar></Navbar>


     <Routes>

      <Route path='/' element={<Hero/>}></Route>

      <Route path='/about' element={<About/>}></Route>

      <Route path='/menu' element={<Menu/>}></Route>

      <Route path='/gallery' element={<Gallery/>}></Route>

       <Route path='/reservation' element={<Reservation/>}></Route>

       <Route path='/admin' element={<AdminLogin/>}></Route>

       <Route path="/dashboard" element={<AdminDashboard/>}></Route>
     </Routes>

     </Router>
    </>
  )
}

export default App
