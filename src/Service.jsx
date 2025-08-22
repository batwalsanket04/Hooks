import React from 'react'
import { useNavigate } from 'react-router-dom';

const Service = () => {
  const nav=useNavigate()
  return (
     <>
     <center>
      <h1>Service componant</h1>
      <button className='btn btn-primary fw-bold ' onClick={()=>nav('/')}>Home</button>
     </center>
     
     
     </>
  )
}

export default Service;
