import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import AITools from '../Components/AITools'
import Testimonial from '../Components/Testimonial'
import Plane  from '../Components/Plane'
import Footer from '../Components/Footer'
import CreationItem from '../Components/Creationitem'


function Home() {
  return (
    <div>
        <Navbar/> 
        <Hero/>
        <AITools/>
        <Testimonial/>
        <Plane/>
        <Footer/>
    </div>
  )
}

export default Home