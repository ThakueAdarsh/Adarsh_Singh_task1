import React from 'react'
import { Link } from 'react-router-dom'
export default function Navbar(){
  return (
    <nav style={{width:"100%", height:"100px"}}>
      <h1>This is My website</h1>
      <div style={{justifyContent:'center', alignItems:'center',display:"flex", gap:"20px"}}>
      <Link to="/">Home</Link> 
       <Link to="/courses">Courses</Link> 
        <Link to="/contact">Contact</Link>
        </div>
    </nav>
  )
}