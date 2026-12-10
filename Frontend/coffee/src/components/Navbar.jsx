import React from 'react'
import {Coffee} from 'lucide-react'
import './Navbar.css'
import {Link} from 'react-router-dom'


function Navbar() {
  return (
   <>
   
   <div className='container'>

    <nav className='nav-container'>


      <a href="#home" className='logo'>

        <Coffee size={28}/>
        <span>
            BREW <b>HAVEN</b>
        </span>
        
      </a>

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/reservation">Reserve a Table</Link>
    </nav>

   </div>

   </>
  )
}

export default Navbar
