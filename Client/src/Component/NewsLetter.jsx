import React from 'react'

function NewsLetter() {
  return (
    <div className='flex justify-center'>
      <form className='w-170 mb-50 outline-1 rounded-lg outline-gray-300'>
        <input type="text" name="newsletter" id="newsletter"  placeholder='Enter Your Email' className='border-none outline-none w-130 pl-4 py-3 placeholder-gray-400'/>
        <button className='bg-blue-600 text-white py-3 w-40 rounded-r-lg'>Subscribe</button>
      </form>
    </div>
  )
}

export default NewsLetter
