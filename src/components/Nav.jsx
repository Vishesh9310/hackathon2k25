import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logoacad.png'

const Nav = () => {
  return (
    <>
      <nav className="nav">
        <div className='flex text-center h-20 p-10'>
          <img src={logo} alt="" className='h-15' />
          <h1 className='italic font-semibold text-blue-500 h-20'>Acadmanage</h1>
        </div>
        <ul className="nav space-x-10">
          <Link to="/aboutus" className="nav-item">About Us</Link>
          <Link to="/contactus" className="nav-item">Contact Us</Link>

        </ul>
      </nav>
    </>
  )
}

export default Nav