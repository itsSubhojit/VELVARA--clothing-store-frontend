import React from 'react'
import {Link} from 'react-router-dom'
import './Navbar.css' 
  

export default function Navbar() {
  return (
  
    <nav>
      <div className="brand">
  <strong>Velvara</strong><span className="arrow"></span>
  </div>
    <div className='nav-links'>
        <Link to="/">Home</Link>
        <Link to="/Products">Products</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/About">About</Link>

        <button className="account-btn">Account</button>
    </div>
    </nav>
  
  )
}
