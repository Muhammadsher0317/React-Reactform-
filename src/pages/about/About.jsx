import React from 'react'

import "./About.css"
import Navbar from '../../components/navbar/Navbar'
function About() {
  return (
    
   <>
   <header>
       <Navbar/>
       <div className="Abouts">
        <div className="container">
        <h1>about</h1>
        <h3>Home / <span>About</span>   </h3>
        </div>
       </div>
   </header>


   </>
  )
}

export default About