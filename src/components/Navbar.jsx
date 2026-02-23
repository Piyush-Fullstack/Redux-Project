import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='py-6 px-10 bg-(--c1) flex justify-between items-center'>
            <h2 className='font-extrabold text-2xl'>Media Search</h2>
            <div className='flex gap-5 text-xl items-center'>
                <Link className='font-medium bg-white text-black px-4 rounded-lg hover:bg-amber-50 shadow-2xs' to='/'>Search</Link>
                <Link className='font-medium bg-white text-black px-4 rounded-lg  hover:bg-amber-50 shadow-2xl' to='/collection'>Collection</Link>
            </div>
        </div> 
  )
}

export default Navbar