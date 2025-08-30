
import car from '../assets/assets/car_image1.png'
import user_icon from '../assets/assets/users_icon.svg'
import car_icon from '../assets/assets/car_icon.svg'
import fuel_icon from '../assets/assets/fuel_icon.svg'
import gps_icon from '../assets/assets/location_icon.svg'
import { Link } from 'react-router-dom'



function Car({brand, id, year, transmission, category, fuel_type, seating_capacity, location, pricePerDay, model, image }) {
  return (
    <div>
        <Link to={`/cars/${id}`} className='flex flex-col shadow-lg w-90 h-80 rounded-xl relative'>
            <img src={image} alt="" className='rounded-top-2xl h flex-2 object-cover h-50 w-auto rounded-t-xl'/>
            
            <div className='mt-3 flex-1'>
                <h3 className='pl-2 font-bold'>{brand} {model}</h3>
                <p className='pl-2'><span>{category}</span> • <span>{year}</span></p>
                <div className='flex justify-between pl-3 pr-10'>
                    <p className='flex gap-2'>
                        <img src={user_icon} alt=''/>
                        <span>{seating_capacity} Seats</span>
                    </p>
                    <p className='flex gap-2'>
                        <img src={fuel_icon} alt="" />
                        <span>{fuel_type}</span>
                    </p>
                </div>
                <div className='flex justify-between pl-3 pr-7'>
                    <p className='flex gap-2'>
                        <img src={car_icon} alt=''/>
                        <span>{transmission}</span>
                    </p>
                    <p className='flex gap-2'>
                        <img src={gps_icon} alt="" />
                        <span>{location}</span>
                    </p>
                </div>
            </div>
        </Link>
      
    </div>
  )
}

export default Car
