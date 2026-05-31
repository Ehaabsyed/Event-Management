import React from 'react'
import { useNavigate } from 'react-router-dom'
import bg from '../assets/bg-event.jpg'
function Home() {
  const navigate =useNavigate()
  return (
    <div className='h-screen w-full bg-zinc-900 relative flex-col text-blue-600 flex items-center justify-center text-5xl'>
      <img className='absolute top-0 left-0 h-screen w-full' src={bg} alt="" />
      <button onClick={() => navigate('/generate')} className='px-7 py-2 z-10 cursor-pointer rounded-full bg-[#A62A5F] addfont border-[#501F66] hover:scale-110 transition ease-in-out duration-150 border-4 mt-80 text-white'>Get Pass</button>
    </div>
  )
}

export default Home