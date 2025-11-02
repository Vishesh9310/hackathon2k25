import React from 'react'

const Login = () => {
  return (
    <div className='w-full flex justify-center'>
      <div>
        <h1 className='text-blue-400 font-bold'>Login</h1>
      <form action="" className='m-auto w-200 bg-amber-50 p-10 border-2 border-amber-100 rounded-2xl'>
        <div>
        <input type="text" id='name' />
        <label htmlFor="name">Student Name</label>
        </div>

        <div>
        <input type="text" id='name' />
        <label htmlFor="name">Father's Name</label>
        </div>

        <div>
        <input type="text" id='name' />
        <label htmlFor="name">Enrollment No</label>
        </div>

        
        <div>
        <input type="text" id='name' />
        <label htmlFor="name">Semester</label>
        </div>

        <button>
          submit
        </button>

      </form>
      </div>
    </div>
  )
}

export default Login