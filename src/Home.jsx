import React from 'react'
//import  1
import { useNavigate } from 'react-router-dom'

//call 2 must beb  



const Home = () => {
  const nav=useNavigate()
  return (
    <>

    <center>
      <h1>Home Componant</h1>

      <button className='btn btn-primary fw-bold mx-3' onClick={()=>nav('/about')}>About Us</button>

    </center>
    
    
    
    </>
  )
}

export default Home
