import React from 'react'
import filterIcon from '../assets/assets/filter_icon.svg'
import searchIcon from '../assets/assets/search_icon.svg'

function SearchBar() {
  return (
    <div className='flex justify-center shadow-lg mb-20' >
      <div className='flex justify-between  items-center py-2 px-4 shadow-2xl outline-gray-300 rounded-full w-130 mb-25'>
        <img src={searchIcon} alt="" className='h-5'/>
        <input type="text"  className='outline-none border-none w-110 px-1' placeholder='Search by Make, Model, or features'/>
        <img src={filterIcon} alt="" className='h-5'/>
      </div>
    </div>
  )
}

export default SearchBar
