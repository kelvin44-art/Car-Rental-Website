import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import Bookings from './Pages/Bookings'
import NavBar from './Component/Nav'
import SingleCar from './Pages/SingleCar'
import CarInfo from './Cards/CarInfo'

function App() {
  return (
    <div>
       <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cars' element={<Cars/>}/>
        <Route path='/cars/:id' element={<SingleCar/>}/>
        <Route path='/bookings' element={<Bookings/>}/>
        <Route path='/info' element={<CarInfo/>}/>
      </Routes>
    </div>
  )
}

export default App
