import { useState } from 'react'

import Navbar from './Component/Navbar'
import HeroSection from './Component/Herosection/Herosection'
import Partners from './Component/Patner/Partners'
import Feature from './Component/Feature'
import WHO from './Component/WHO'
import Services from './Component/Services'
import Projects from './Component/Projects'
import SeoSection from './Component/SeoSection'
import CompanyFacts from './Component/Fact'
import Testimonials from './Component/Testimonials'
import ContactSection from './Component/Contact'
import Footer from './Component/Footer'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <HeroSection/>
     {/* <Partners/> */}
     <Feature/>
     <WHO/>
     <Services/>
     <Projects/>
     <SeoSection/>
     <CompanyFacts/>
     <Testimonials/>
     <ContactSection/>
     <Footer/>
    </>
  )
}

export default App
