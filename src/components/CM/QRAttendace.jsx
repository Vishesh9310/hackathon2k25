import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import '../../styles/QrAttendance.css';
import '../qrAttendance';

const QRAttendace = () => {
  const [attendance, setAttendance] = useState([]);
  const [name, setName] = useState('');

  const markAttendance = (name) => {
    const entry = {
      student: name,
      time: new Date().toLocaleeString()
    };
    attendance.push(entry);
  }

  const handleChange = (e) => {
    const value= e.target.value;
    setName(value);
  }

  return (
    <div className='w-full flex justify-center'>
      <div className=" w-fit">
        <header>
          <h1 className='italic'>QR Attendance</h1>
          <p>Scan QR for instant attendance (stored without database)</p>
        </header>

        <div className="qr-box">
          <h3>📷 Scan QR for Attendance</h3>
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CollegeAttendance" alt="QR Code" />
          <p className="note">Attendance will be saved temporarily without database.</p>
        </div>

        <div className="card">
          <h2>💰 Fees Breakdown</h2>
          <table>
            <tr>
              <th>Category</th>
              <th>Amount (₹)</th>
            </tr>
            <tr>
              <td>Tuition Fee</td>
              <td>25,000</td>
            </tr>
            <tr>
              <td>Library Fee</td>
              <td>2,000</td>
            </tr>
            <tr>
              <td>Examination Fee</td>
              <td>1,500</td>
            </tr>
            <tr>
              <td>Sports & Activities</td>
              <td>1,000</td>
            </tr>
            <tr>
              <td className="highlight">Total</td>
              <td className="highlight">29,500</td>
            </tr>
          </table>
          <p className="note">* Category wise breakdown of college fees for current semester.</p>
        </div>

        
        <form action="" className='bg-pink-200 rounded-2xl p-14'>
          <label htmlFor="name">First Name</label>
          <input type="text" id='name' required className='border-none outline-none' onChange={handleChange} />
          <button onClick={markAttendance}>Submit</button>
        </form>

        

        <div>
          {attendance.map((data, index) => {
            if(!attendance) return null;
            return (
            <div key={index}> <h1>{data.student}</h1></div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default QRAttendace