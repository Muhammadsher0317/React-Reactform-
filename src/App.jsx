import React from 'react'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import About from './pages/about/About'
import Service from './pages/service/Service'
import Portifolio from './pages/portifolio/Portifolio'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
function App() {
  return (
    <div className='app'>
       <BrowserRouter>
       <Routes>
       <Route path='/' element={<Home/>}/>
         <Route path='/about' element={<About/>}/>
         <Route path='/service' element={<Service/>}/>
         <Route path='/portifolio' element={<Portifolio/>}/>
       </Routes>
       
    </BrowserRouter>
    </div>
  )
}

export default App