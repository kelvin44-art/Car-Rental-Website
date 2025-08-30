import React from 'react'

function RecurrentTitles({header, content}) {
  return (
    <div className='flex justify-center mb-10'>
        <div className='flex flex-col justify-center'>
            <h1 className='font-bold text-4xl text-center mt-30 mb-2'>{header}</h1>
            <p className='text-gray-600'>{content}</p>
        </div>
    </div>
  )
}

export default RecurrentTitles
