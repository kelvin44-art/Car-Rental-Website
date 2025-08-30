import React from 'react'
import bannerCar from '../assets/assets/banner_car_image.png'

function FooterHero() {
  return (
   <div className='flex justify-center mt-20'>
     <div className='flex items-center justify-between px-13 bg-blue-600 w-[90%] rounded-xl'>
        <div>
            <h1 className='font-bold text-3xl text-white mb-3'>Do You Own a Luxury Car?</h1>
            <p className='text-white'>Monetize your vehicle effortlessly by listing it on CarRental. <br />
                We take care of insurance, driver verification and secure payments — so <br /> you can earn 
                passive income, stress-free.
            </p>
            <p className='bg-white w-30 text-center mt-5 py-1 rounded-lg'>List your car</p>
        </div>
        <img src={bannerCar} alt="" className='h-43 mt-20'/>
      
    </div>
   </div>
  )
}

export default FooterHero
