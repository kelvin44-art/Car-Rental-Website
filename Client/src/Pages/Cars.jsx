import React from 'react'
import RecurrentTitles from '../Component/RecurrentTitles'
import SearchBar from '../Component/SearchBar'
import { dummyCarData } from '../assets/assets/assets'
import Car from '../Cards/Car'

function Cars() {
  return (
    <div>
        <RecurrentTitles header={'Available Cars'} content={'Browse our selection of premium vehicles available for your next adventure'}/>
        <SearchBar/>
        <div className='flex justify-center'>
               <div className='grid grid-cols-[1fr_1fr_1fr] gap-y-15  gap-x-10'>
               {
               dummyCarData.map((items, index) => {
                 return <Car key={index} id={items._id} image={items.image} category={items.category} model={items.model} year={items.year} transmission={items.transmission} brand={items.brand} fuel_type={items.fuel_type} pricePerDay={items.pricePerDay} location={items.location} seating_capacity={items.seating_capacity} />
               })
             }
             </div>
             </div>
             
        
    </div>
  )
}

export default Cars
