import React from 'react'
import style from "./MyNavbar.module.css"
import logo from "../../assets/Button container.png"

export default function MyNavbar() {
  return <>
  
<div className='container  p-5'>

  <div className='parant d-flex  justify-content-between align-items-center'>

    <div className='child1-logo'><img src={logo} alt="" /></div>


    <div className='child2-links d-flex align-items-center justify-content-between '>
      <ul className='d-flex list-unstyled gap-5 align-items-center m-0 '>
        <li className='text-success'>Home</li>
        <li>Find Jobs</li>
        <li>About US</li>
        <li>Contact</li>
      </ul>

      <div className='ms-5'>
        <button className='me-5 fw-bold border-0 bg-white text-success text-decoration-underline'>Register</button>
        <button className='text-white bg-success border-0 px-4 py-2 rounded-3'>Login</button>
      </div>

    </div>




  </div>
</div>
  
  
  </>
    
  
}
