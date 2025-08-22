import React from 'react'
import { useNavigate } from 'react-router-dom';

const Contact = () => {
  const nav=useNavigate()
  return (
     <>
     <center>
      <h1>Contact us componant</h1>
      <button className='btn btn-primary fw-bold ' onClick={()=>nav('/service')}>service</button>
     </center>
     
     
     </>
  )
}

export default Contact;
