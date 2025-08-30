import {  Children, createContext, useState } from 'react'
import { dummyCarData } from '../assets/assets/assets'

const ShopContext = createContext()



function CarContext({Children}) {

  const value = {
    dummyCarData
  }
  return (
    <div>
      <h1>Hello There</h1>
    <ShopContext.Provider value={value}>
        {Children}
    </ShopContext.Provider>
    </div>
  )
}

export default CarContext

