import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Note.css'

const Note = () => {
  return (
    <div className='p-20'>
      <ul className='grid grid-cols-3 gap-20 w-full'>
        <Link  to='/studypage' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>BCA</Link>
        <Link  to='/bpsc' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>BPSC</Link>
        <Link  to='/cds' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>CDS</Link>
        <Link  to='/iit' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>IIT</Link>
        <Link  to='/mts' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>MTS</Link>
        <Link  to='/neet' className='ctH note-items bg-amber-100 text-blue-400 hover:text-blue-600 rounded-xl'>NEET</Link>
      </ul>
    </div>
  )
}

export default Note