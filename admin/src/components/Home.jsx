import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate=useNavigate()
  return (
    <div className='h-screen w-full flex flex-col justify-center items-center bg-amber-400 text-black'>
        <h1 className='text-5xl font-semibold'>ADMINS PAGE🔐</h1>
        <button onClick={()=>navigate("/scan")} className='px-10 py-2 mt-5 hover:bg-black hover:text-amber-400 transition ease-in-out duration-100 font-medium border-black border-2 rounded-lg text-xl cursor-pointer'>Scan</button>
    </div>
  )
}

export default Home