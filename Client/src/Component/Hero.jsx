import React from 'react'
import maincar from '../assets/assets/main_car.png'
import SearchItem from './SearchItem'

function Hero() {
  return (
    <div className='shadow-lg mt-5'>
        <h1 className='font-bold text-5xl text-center bg-transparent'>Luxury Cars for Rent</h1>
        <SearchItem/>
        <div className='flex justify-center'>
            <img src={maincar} alt="" className='w-230 mt-15'/>
        </div>
    </div>
  )
}

export default Hero
