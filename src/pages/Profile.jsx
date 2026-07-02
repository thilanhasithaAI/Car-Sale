import React from 'react'
import { useSelector } from 'react-redux';
import {useRef} from 'react'

export default function Profile() {
  const fileRef = useRef(null);

  const {currentUser} = useSelector((state) => state.user);
  return (
    <div className='p-3 max-w-lg mx-auto'>
      <h1 className='text-3xl font-semibold text-center my-7'>Profile</h1>

      <form className='flex flex-col  gap-4'>

        <input type='file'ref={fileRef} hidden accept='image/*'/>

        <img onClick={() => fileRef.current.click()} 
        src={currentUser.avatar} alt='Profile' className='rounded-lg w-24 h-24 object-cover cursor-pointer self-center mt-2'/>
        <input type="text" placeholder="Name" placeholder='UserName'id='username'className='border p-3 rounded-lg'/>
        <input type="email" placeholder="Email" placeholder='Email'id='email'className='border p-3 rounded-lg'/>
        <input type="password" placeholder="Password" placeholder='Password'id='password'className='border p-3 rounded-lg'/>

        <button className='bg-slate-800 text-white rounded-lg  p-3 uppercase hover:opacity-95
        disabled:opacity-80' >Update</button>
      </form>

      <diV className='flex justify-between mt-5'>
        <span className='text-red-700 cursor-pointer'>Delete Account</span>
        <span className='text-red-700 cursor-pointer'>Sign Out</span>
        
      </diV>
    </div>
  )
}
