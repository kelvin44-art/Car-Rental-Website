import React, { useEffect, useState } from 'react'
import CarInfo from '../Cards/CarInfo'
import { dummyCarData } from '../assets/assets/assets'
import { useParams } from 'react-router-dom'

function SingleCar() {
    const {id} = useParams()
    const [oneProduct, setOneProduct] = useState(false)

    const fetchProductData = async () =>{
      dummyCarData.map(item =>{
        if(item._id === id){
          setOneProduct(item)
          console.log(item)
        }
      })
    }

    useEffect(() => {
        fetchProductData()
    }, [id, dummyCarData])
  return (
    <div>
     {
      oneProduct? <CarInfo brand={oneProduct.brand} fuel_type={oneProduct.fuel_type} seating_capacity={oneProduct.seating_capacity} image={oneProduct.image} transmission={oneProduct.transmission} model={oneProduct.model} year={oneProduct.year} description={oneProduct.description} location={oneProduct.location} pricePerDay={oneProduct.pricePerDay}/> : <p>Product Does Not Exist</p>
     }
      
    </div>
  )
}

export default SingleCar
