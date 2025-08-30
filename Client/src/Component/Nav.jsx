import React from 'react'
import logo from '../assets/assets/logo.svg'
import {Link} from 'react-router-dom'
import search from '../assets/assets/search_icon.svg'

function NavBar() {
  return (
    <div>
      <div className='shadow-lg py-4'>
        <nav className='flex justify-between mx-34 items-center'>
          <img src={logo} alt="" />
          <ul className='flex justify-between gap-5 mx-15 items-center cursor-pointer'>
            <Link to="/">Home</Link>
            <Link to="/cars">Cars</Link>
            <Link to='/bookings'>My Bookings</Link>
          </ul>
          <div className='flex border-1 px-3 py-1 border-gray-400 rounded-2xl'>
            <input type="text" placeholder='Search' className='border-none outline-none' />
            <img src={search} alt="" className='pl-2'/>
          </div>
          <div>List of Cars</div>
          <div className='bg-blue-600 text-white py-2 px-7 rounded-xl'>Login</div>
        </nav>
      </div>
    </div>
  )
}

export default NavBar
