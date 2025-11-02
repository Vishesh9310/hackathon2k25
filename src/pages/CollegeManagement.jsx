import React from 'react'
import { Link } from 'react-router-dom';
import image from '../assets/image.png';
import event from '../assets/event.jpeg';
import fees from '../assets/fees.png';
import qrBasedattendance from '../assets/qrBasedattendance.png';
import result from '../assets/result.png';
import '../styles/CollegeManagement.css';

const CollegeManagement = () => {
  return (
     <main className="clg-slides">
      <img src={image} alt="Campus Image" className='w-screen h-[200px]'/>
        <ul className="CollegeManagement-options">
            <Link to="/event" className='CollegeManagement-card'>
                <h1>Event</h1>
                <img src={event} alt="Event"/>
                <p>Events with table data and upcoming schedules.</p>
            </Link>

            <Link to="/fees" className="CollegeManagement-card">
                <h1>Fees Structure</h1>
                <img src={fees} alt="Fees"/>
                <p>View complete fees structure with category wise breakdown.</p>
            </Link>

            <Link to="/qrattend" className="CollegeManagement-card">
                <h1>QR Based Attendance</h1>
                <img src={qrBasedattendance} alt="Attendance"/>
                <p>Scan QR for instant attendance, stored without database.</p>
            </Link>

            <Link to="/result" className="CollegeManagement-card">
                <h1>Result</h1>
                <img src={result} alt="Result"/>
                <p>Submit result forms and view your performance instantly.</p>
            </Link>
        </ul>
    </main>
  )
}

export default CollegeManagement