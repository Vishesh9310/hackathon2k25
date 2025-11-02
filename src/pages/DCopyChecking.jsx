import React from 'react'
import '../styles/DCopyChecking.css'

const DCopyChecking = () => {
  return (
    <main className="main-checking">
        <h1>AI Online Copy Checking</h1>

        <div className="card">
            <form id="copyCheckForm">
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" required />
                </div>
                <div className="form-group">
                    <label>Father's Name</label>
                    <input type="text" required />
                </div>
                <div className="form-group">
                    <label>Enrollment No</label>
                    <input type="text" required />
                </div>
                <div className="form-group">
                    <label>Course</label>
                    <input type="text" required />
                </div>
                <div className="form-group">
                    <label>Semester / Year</label>
                    <select required>
                        <option value="">Select</option>
                        <option>1st Sem</option>
                        <option>2nd Sem</option>
                        <option>3rd Sem</option>
                        <option>4th Sem</option>
                        <option>5th Sem</option>
                        <option>6th Sem</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Subject</label>
                    <input type="text" required />
                </div>
                <div className="form-group">
                    <label>Paper Code</label>
                    <input type="text" required />
                </div>

                <label className="file-upload">
                    <input type="file" id="fileUpload" required />
                    📎 Upload Answer Copy
                </label>

                <button type="submit">Check Copy with AI</button>
            </form>
        </div>

        <div className="card result-box" id="resultBox">
            <h3>✅ AI Checking Result:</h3>
            <p id="resultText">Your copy is being checked... please wait.</p>
        </div>

    </main>

  )
}

export default DCopyChecking