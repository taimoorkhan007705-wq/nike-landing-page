import React from 'react'
import logo from "../images/brand_logo.png";


const Navigation = () => {
  return (
    <nav>
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>

      <ul>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#location">Location</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
    
      </ul>
          <button className="login_button">Login</button>
    </nav>
  )
}

export default Navigation
