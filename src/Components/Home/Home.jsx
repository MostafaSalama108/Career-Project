import React from 'react'
import style from "./Home.module.css"
import logo from "../../assets/Card.png"


export default function Home() {
  return <>
  
  <div className="container">

<div className='parant d-flex justify-content-between '>

<div className='child1-info mt-5 p-0  w-50'>
  <h3 className='fs-1 mb-5'>The <span className='text-success'>#1</span> #1 Job Board for 
Hiring or Find your next job in <span className='text-success'>Egypt</span> </h3>

  <p className='text-secondary'>Each month, more than 3 million job seekers turn to website in their search for work, making over 140,000 applications every single day</p>


</div>

<div className='child2-imge'>
  <img src={logo} alt="" />
</div>


</div> 


  </div>
  
  
  
  </>
  
  
}
