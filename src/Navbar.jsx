import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
   
  
      <nav className="navbar navbar-expand-lg navbar-light bg-light m-0 p-2 ">
        <div className="container-fluid">
          <NavLink className="navbar-brand fw-bold ms-5" to="/">
  
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse d-flex justify-content-around " id="navbarNavDropdown">
            <ul className="navbar-nav fw-bold ms-5">
              <li className="nav-item mx-5">
                <NavLink className="nav-link" to="/">Home</NavLink>
              </li>
              <li className="nav-item mx-5">
                <NavLink className="nav-link" to="/about/sanket">About</NavLink>
              </li>
              <li className="nav-item mx-5">
                <NavLink className="nav-link" to="/contact">Contact Us</NavLink>
              </li>
              <li className="nav-item mx-5">
                <NavLink className="nav-link" to="/service">Service</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
  
 

    
    
    
    
    
    </>
    
  )
}

export default Navbar
