import React from 'react'
import search from '../assets/assets/search_icon.svg'
function SearchItem() {
  return (
    <div className='flex justify-center'>
        <form className='flex justify-center items-center gap-5 shadow-lg outline-1 outline-gray-300 mt-13 rounded-full w-220'>
        <div className='flex justify-between py-6 gap-7'>
        <div>
            <h5>Pickup Location</h5>
            <select name="select" id=""  className='text-gray-500'>
                <option value="Nairobi">Nairobi</option>
                <option value="Nakuru">Nakuru</option>
                <option value="Eldoret">Eldoret</option>
            </select>
        </div>
        <div>
            <h5>Pick-up Date</h5>
            <input type="date" className='text-gray-500'/>
        </div>
        <div>
            <h5>Return Date</h5>
            <input type="date" className='text-gray-500' />
        </div>
        </div>
        <div type='submit' className='flex ml-20 gap-3 rounded-full items-center py-[10px] px-[30px] text-white bg-blue-600'>
            <img src={search} alt=""  className='h-4'/>
            <span>Search</span>
        </div>
    </form>
    </div>
  )
}

export default SearchItem
