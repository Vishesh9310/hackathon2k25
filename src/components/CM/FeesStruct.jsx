

const FeesStruct = () => {
  return (
    <div className="w-screen flex justify-center ">
        <div className="w-fit">
        <header>
            <h1>College Fees Structure</h1>
            <p>View complete fees structure with category-wise breakdown.</p>
        </header>

        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 mb-5">
            <h2 className='mb-5 text-lg text-blue-400'>Tuition Fees</h2>
            <table>
                <tr>
                    <th>Course</th>
                    <th>General</th>
                    <th>OBC</th>
                    <th>SC/ST</th>
                </tr>
                <tr>
                    <td>BCA</td>
                    <td>₹25,000</td>
                    <td>₹20,000</td>
                    <td>₹15,000</td>
                </tr>
                <tr>
                    <td>B.Tech</td>
                    <td>₹50,000</td>
                    <td>₹45,000</td>
                    <td>₹35,000</td>
                </tr>
                <tr>
                    <td>MCA</td>
                    <td>₹30,000</td>
                    <td>₹25,000</td>
                    <td>₹20,000</td>
                </tr>
            </table>
        </div>

        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 mb-5">
            <h2>Hostel Fees</h2>
            <table>
                <tr>
                    <th>Room Type</th>
                    <th>Fee / Year</th>
                </tr>
                <tr>
                    <td>2-Seater Room</td>
                    <td>₹18,000</td>
                </tr>
                <tr>
                    <td>3-Seater Room</td>
                    <td>₹15,000</td>
                </tr>
                <tr>
                    <td>4-Seater Room</td>
                    <td>₹12,000</td>
                </tr>
            </table>
        </div>

        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 mb-5">
            <h2>Other Fees</h2>
            <table>
                <tr>
                    <th>Particulars</th>
                    <th>Amount</th>
                </tr>
                <tr>
                    <td>Examination Fee</td>
                    <td>₹2,000</td>
                </tr>
                <tr>
                    <td>Library Fee</td>
                    <td>₹1,500</td>
                </tr>
                <tr>
                    <td>Sports Fee</td>
                    <td>₹1,000</td>
                </tr>
            </table>
            <p className="note">Note: Fees are subject to change as per university regulations.</p>
        </div>

        <div className="bg-blue-50 rounded-2xl shadow-lg p-5 mb-5">
            <h2>Total Estimated Cost</h2>
            <p className="highlight">💰 Approx. ₹70,000 – ₹1,00,000 per year (depending on course & category)</p>
        </div>
    </div>
    
    </div>
  )
}

export default FeesStruct