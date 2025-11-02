import React from 'react';
import '../../styles/Result.css';

const Result = () => {
  return (
    <div className='flex justify-center'>
        <div className="w-200">
        <h2 className='text-blue-600 font-bold text-4xl'>Student Result Portal</h2>
        <form id="resultForm">
            <label for="collegeId">College ID:</label>
            <input type="text" id="collegeId" required />

            <label for="stdName">Student Name:</label>
            <input type="text" id="stdName" required />

            <label for="course">Course:</label>
            <select id="course" required >
                <option value="">--Select Course--</option>
                <option value="BCA">BCA</option>
                <option value="B.Tech">B.Tech</option>
                <option value="MBA">MBA</option>
            </select>

            <label for="semester">Semester:</label>
            <select id="semester" required >
                <option value="">--Select Semester--</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
            </select>

            <button type="submit">Get Result</button>
        </form>

        <div id="result" className="result-box visiblity-none"></div>
    </div>
    
    </div>
  )
}

export default Result