import React from 'react'
import user from '../assets/assets/user_profile.png'

function FeedBack() {
  return (
    <div className='flex justify-center gap-7'>
        <div className='shadow-lg w-70 h-60 px-5 py-4'>
        <div className='flex gap-5 mb-4'>
            <img src={user} alt="" className='h-13 rounded-full'/>
            <div>
                <p className='font-bold'>John Smith</p>
                <p className='text-gray-700'>New York, USA</p>
            </div>
        </div>
        <div></div>
        <p>"I've rented cars from various companies, but the experience with CarRental was exceptional."</p>
        </div>

        <div className='shadow-lg w-70 h-60 px-5 py-4'>
            <div className='flex gap-5 mb-4'>
                <img src={user} alt="" className='h-13 rounded-full'/>
                <div>
                    <p className='font-bold'>Emma Rodriguez</p>
                    <p className='text-gray-700'>Barcelona, Spain</p>
                </div>
            </div>
            <div></div>
            <p>"I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service."</p>
        </div>

        <div className='shadow-lg w-70 h-60 px-5 py-4'>
        <div className='flex gap-5 mb-4'>
            <img src={user} alt="" className='h-13 rounded-full'/>
            <div>
                <p className='font-bold'>Ava Johnson</p>
                <p className='text-gray-700'>Sydney, Australia</p>
            </div>
        </div>
        <div></div>
        <p>"CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!"</p>
        </div>
    </div>
  )
}

export default FeedBack
