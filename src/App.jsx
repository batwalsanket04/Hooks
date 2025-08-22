 import React from 'react'
 import { BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Service from './Service'
import Contact from './Contact'

  
 const App = () =>
   {
   return (
      <>
      <Router>
        <Navbar/>
        <Routes>

{/* access url data */}
          <Route path='/' element={<Home/>}/>
          <Route path='/about/:name' element={<About/>}/>
          <Route path='/service' element={<Service/>}/>
          <Route path='/contact' element={ <Contact/>}/>


        </Routes>
      </Router>
      
      
      </>
   )
 }
 
 export default App;
 