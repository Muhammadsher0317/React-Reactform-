import React from 'react'
import { NavLink } from 'react-router-dom'

import "./Navbar.css"
function Navbar() {
  return (
    
    <nav>
        <div className="container">
           <img src="/imgs/Logo (1).svg" alt="" />
            <ul>
                <li><NavLink to={"/"}>Home</NavLink></li>
                <li>
                    <NavLink to={"/about"}>About</NavLink>

                </li>
                <li><NavLink to={"/service"}>Service</NavLink></li>
                <li><NavLink to={"/portifolio"}>Portifolio</NavLink></li>
            </ul>
            <button className='navbarbutton'>Contact</button>
        </div>
    </nav>
  )
}

export default Navbar