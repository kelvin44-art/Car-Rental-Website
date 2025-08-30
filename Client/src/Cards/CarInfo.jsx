import React from 'react'
import  '../App.css'
import car from '../assets/assets/car_image1.png'
import icon from '../assets/assets/fuel_icon.svg'
import gps from '../assets/assets/location_icon.svg'
import users from '../assets/assets/users_icon.svg'
import carIcon from '../assets/assets/car_icon.svg'

function CarInfo({brand, id, year, transmission, category, description, fuel_type, seating_capacity, location, pricePerDay, model, image}) {

  return (
    <div className='flex justify-center mt-30'>
      <div className='w-160 mr-8'>
        <img src={image} alt="" className='w-160 h-auto rounded-xl'/>
        <p className='font-bold text-3xl'>{brand}</p>
        <p>{model} {year}</p>
        <div className='flex justify-evenly'>
            <div className='flex flex-col items-center rounded-xl bg-gray-200 py-4 w-39'>
                <img src={icon} alt="" className='h-7'/>
                <p>{seating_capacity} Seats</p>
            </div>
             <div className='flex flex-col items-center bg-gray-200 rounded-xl py-4 w-39'>
                <img src={users} alt="" className='h-7'/>
                <p>{fuel_type}</p>
            </div>
            <div className='flex flex-col items-center bg-gray-200 rounded-xl py-4 w-39'>
                <img src={carIcon} alt="" className='h-7'/>
                <p>{transmission}</p>
            </div>
             <div className='flex flex-col items-center bg-gray-200 rounded-xl py-4 w-39'>
                <img src={gps} alt="" className='h-7'/>
                <p>{location}</p>
            </div>
        </div>
        <h2 className='font-bold text-2xl mt-5'>Description</h2>
        <p className='mt-2'>{description}</p>

      </div>
      <div className='flex flex-col w-70 border-1 h-90 rounded-xl'>
        <p className='flex justify-between mr-5'>
            <span>${pricePerDay}</span> 
            <span>per day</span>
        </p>
        <form action="" className='flex flex-col'>
            <label htmlFor="pickUpDate">Pick-up Date</label>
            <input type="date" />
            <label htmlFor="pickUpDate">Pick-up Date</label>
            <input type="date" />
            <button type='submit' className='bg-blue-400 py-2 mx-4'>Book Now</button>
            <p>No credit card required to book</p>
        </form>
      </div>
    </div>
  )
}

export default CarInfo
