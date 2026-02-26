import React, { useState } from 'react'
import { Route } from 'react-router-dom'
import Navbar from '../../components/navbar/Navbar'
import { FaArrowLeft, FaArrowRight, FaChartBar, FaDownload, FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { SiFramework7 } from 'react-icons/si';
import "./Home.css"
import { FaPhoneAlt, FaRegEdit } from 'react-icons/fa';
import { HiSquares2X2 } from 'react-icons/hi2';
import { LuSquareActivity } from 'react-icons/lu';
import { MdEmail, MdOutlineMail } from 'react-icons/md';
import { IoLocationSharp, IoLogoLinkedin } from 'react-icons/io5';
import { TbGauge } from 'react-icons/tb';
import Footer from '../../components/footer/Footer';
function Home() {
  const [cardsmodal,setcardsmodal]=useState(false)
  return (
<>
   <header>
  <Navbar/>
  <div className="hero">
    <div className="container">
      <div className="heroinfo">
        <h3>Hello,  <span>I’m</span></h3>
        <h1>robert fox</h1>
        <h4>Professional Product Designer</h4>
        <button>let’s talk</button>
      </div>
      <img src="/imgs/mainperson.svg" alt="" />
      <div className="iconscards">
         <div className="iconsrow">
          <FaInstagram/>
         </div>
         <div className="iconsrow">
           <FaFacebookF />
         </div>
        <div className="iconsrow">
 <FaLinkedin />
        </div>
        <div className="iconsrow">
 <SiFramework7 />
        </div>
        
      </div>
    </div>
  </div>
   </header>

   <section className='aboutme'>
    <div className="container">
      <div className="abouthalfimg">
        <div className="imgwithperson">
        <img src="/imgs/Imageone.svg" alt="" />
        <div className="imgwithnumber">
          <h1>Saticfied
          Customers</h1><span>25</span>
        </div>
      </div>
       <div className="imgwithperson">
        <div className="imgwithnumber">
          <span>8</span>
          <h1>Year
of experience</h1>
        </div>
        <img src="/imgs/Imagetwo.svg" alt="" />
      </div>
      </div>
      <div className="aboutrightimg">
        <div className="rightrightimg">
          <span>01</span></div>
          <div className="rightleftimg">
            <h1>about me</h1>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
          </div>

      </div>
    </div>
   </section>
   <section className='imght'>
    <div className="container">
      <img src="/imgs/imgthemeone.svg" alt="" />
      <img src="/imgs/themetwo.svg" alt="" />
      <img src="/imgs/theme3.svg" alt="" />
      <img src="/imgs/theme4.svg" alt="" />
      <img src="/imgs/theme5.svg" alt="" />
    </div>
   </section>
   <section className='work'>
    <div className="container">
      <h1>let’s work together on Your Next Project</h1>
      <button>HIRE ME NOW</button>
       <p> <FaDownload /> Download CV</p>
    </div>
   </section>
   <section className='myservice'>
    <div className="container">
      <h1><span>02</span>my service</h1>
      <div className="myservicecards">
        <div className="myservucebox">
         <div className="myserviceicon">
           <FaRegEdit />
         </div>
          <h3 className='ocupation'>UI/UX Design</h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Vuis enim velit ullamco</p>
        </div>
        <div className="myservucebox">
         <div className="myserviceicon">
           <HiSquares2X2 />
         </div>
          <h3 className='ocupation'>UI/UX Design</h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Vuis enim velit ullamco</p>
        </div>
        <div className="myservucebox">
         <div className="myserviceicon">
          <FaChartBar />
         </div>
          <h3 className='ocupation'>UI/UX Design</h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Vuis enim velit ullamco</p>
        </div>
        <div className="myservucebox">
         <div className="myserviceicon">
          <LuSquareActivity />
         </div>
          <h3 className='ocupation'>UI/UX Design</h3>
          <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Vuis enim velit ullamco</p>
        </div>
      </div>
    </div>
   </section>
   <section className='myporitolios'>
    <div className="container">
      <div className="portifoliorow">
        <h1><span>03</span>portfolio</h1>
        <div className="portifoliobtn">
          <button>ALL</button>
          <button>ui/ux design</button>
          <button>PRODUCT DESIGN</button>
          <button>BRANDING</button>
          <button>WEB DESIGN</button>
        </div>
        <div className="rowportifolioicon">
        <button><FaArrowLeft /></button>
        <button><FaArrowRight /></button>
        </div>
      </div>
      <div className="portifoolioimg">
       <div className="portifolioimgs">
         <img src="/imgs/Rectangle 9.svg" alt="" />
        
       </div>
           <div className="portifolioimgs">
            <img src="/imgs/Image2.svg" alt="" />
          
           </div>
           <div className="portifolioimgs">
            <img src="/imgs/Image3.svg" alt="" />
           </div>
      </div>
    </div>
   </section>
   <section className='testimosol'>
    <div className="container">
      <img src="/imgs/personimg.svg" alt="" />
      <div className="testomiolinfo">
        <h1 className='testnonumber'> <span className='numberslar'>04</span>
          testimonial</h1>
         
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
          <h3>Esther Howard</h3>
          <h4>CEO of Adebe</h4>
      </div>
      <div className="testoright">
        <h1> <span> 01</span>
         /03</h1>
           <div className="rowportifolioicon">
        <button><FaArrowLeft /></button>
        <button><FaArrowRight /></button>
        </div>
      </div>
    </div>
   </section>
   <section className='contaclinfo'>
    <div className="container">
          <div className="contactrights">
            <h1 className='contacslar'> <span>05</span> contact</h1>
             
             <div className="iconwithnumber">
              <FaPhoneAlt /> 
               
              <div className="displrow">
                <h1>Phone</h1>
                <h3>(219) 555-0114</h3>
              </div>
              </div>
               <div className="iconwithnumber">

               <MdOutlineMail />
              <div className="displrow">
                <h1>Email</h1>
                <h3>robertfox@example.com</h3>
              </div>
              </div>

                <div className="iconwithnumber">
                      <IoLocationSharp/>

               
              <div className="displrow">
                <h1>Address</h1>
                <h3>4517 Washington Ave. Manchester, Kentucky 39495</h3>
              </div>
              </div>
              <div className="displrowicon">
               <div className="iconrow">
                  <IoLogoLinkedin />
               </div>
                 <div className="iconrow"><TbGauge /></div> 
                  <div className="iconrow"><FaInstagram /></div> 
                <div className="iconrow">
                 <FaFacebookF /> </div> 
              </div>
          </div>
          <div className="contactlefts">
            <h1>I’m always open to discussing <span> product design work </span>or partnership </h1>
            <div className="contactleft">
              <div className="yoursname">
                <h3>Your name*</h3>
                <input className='namesinput' type="text"  placeholder='Enter your name here'/>
              </div>
              <div className="addreslar">
                <h3>Email Address*</h3>
                <input className='adresinput' type="email" placeholder='Enter your email address' />
              </div>
            </div>
            <div className="message">
              <h3>Message</h3>
              <input className='inputs' type="text" placeholder='Write your message here' />
            </div>
            <button className='sendmesage'>send message</button>
          </div>
    
    </div>
   </section>
    <Footer/>
</>

  )
}

export default Home