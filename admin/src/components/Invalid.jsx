import React from 'react'
import {useNavigate} from 'react-router-dom'
function Invalid() {
    const navigate=useNavigate()

  return (
    <div className='h-screen w-full bg-red-500 flex flex-col justify-center items-center '>
        <h1 className='text-4xl font-bold px-10 py-5 bg-white rounded-2xl'>Invalid Pass</h1>
        <button onClick={()=>navigate("/scan")} className='px-10 py-3 bg-amber-400 rounded-2xl text-xl md:text-2xl cursor-pointer font-semibold mt-10 '>Scan</button>
    </div>
  )
}

export default Invalid