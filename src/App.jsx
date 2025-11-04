import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/navbar'
import Hero from './Components/hero'
import Services from './Components/Services'
import Destinations from './Components/Destinations'
import Booking from './Components/Booking'
import Slider from './Components/Slider'
import Seclast from './Components/Seclast'
import Footer from './Components/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <Navbar/>
       <Hero/>
       <Services/>
       <Destinations/>
       <Booking/>
      <Slider/>
      <Seclast/>
      <Footer/>
      </div>
        
    </>
  )
}

export default App
