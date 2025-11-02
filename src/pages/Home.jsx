import React from 'react'
import { Link } from 'react-router-dom'
import writing from '../assets/writing.png'
import finance from '../assets/finance-education.png'
import plagiarism from '../assets/plagiarism.png'
import '../styles/css.css'

const Home = () => {
  return (
    <div className="home content-center">
      <Link to="/note" className="cards-home">
        <img src={writing} alt="" className='w-full' />
        <h2>Notes</h2>
      </Link>
      <Link to="/college" className="cards-home">
        <img src={finance} alt="" className='w-full' />
        <h2>College Management</h2>
      </Link>
      <Link to="/copycheck" className="cards-home">
        <img src={plagiarism} alt="" className='w-full' />
        <h2>Digital Copy Checking</h2>
      </Link>
    </div>
  )
}

export default Home