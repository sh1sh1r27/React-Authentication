import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-col gap-8 items-center mt-12'>
      <h1 className='text-3xl'>Athenticaion</h1>
      <div className='flex gap-4'>
        <button onClick={()=>navigate('/login')} className='border px-4 py-2 cursor-pointer'>Log In</button>
        <button onClick={()=>navigate('/signup')} className='border px-4 py-2 cursor-pointer'>Sing Up</button>
      </div>
    </div>
  )
}

export default Home
 