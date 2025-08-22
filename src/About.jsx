import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
    const nav=useNavigate()
  return (
    <>
    
    <center>
        <h1>About Componant </h1>

      <button className='btn btn-primary fw-bold mx-3' onClick={()=>nav('/contact')}>Contact Us</button>
         
    </center>
    </>
  )
}

export default About
