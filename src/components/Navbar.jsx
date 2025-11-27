import React from 'react'
import './All.css'

import { Link } from 'react-router-dom'
import Mid from './Mid'



const Navbar = () => {
  return (
    <div >
      <div className='Mnav'>
        <div><h1 className='nav'>SS</h1></div>
          <div className='nav1'>
            {/* <p>Home</p>
            <p>About</p>
            <p>Contact</p> */}
             <Link to="/">Home</Link>
             <Link to="/About">About</Link>
        </div>
      </div>
      
      <Mid/>
   
      
        
        
        
        
      </div>
    
  )
}

export default Navbar