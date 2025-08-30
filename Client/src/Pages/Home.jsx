import NavBar from '../Component/Nav.jsx'
import Hero from '../Component/Hero.jsx'
import RecurrentTitles from '../Component/RecurrentTitles.jsx'
import Car from '../Cards/Car.jsx'
import { dummyCarData } from '../assets/assets/assets.js'
import FooterHero from '../Component/FooterHero.jsx'
import FeedBack from '../Cards/FeedBack.jsx'
import NewsLetter from '../Component/NewsLetter.jsx'

const Home = () => {
  return (
    <div>
      <Hero/>
      <RecurrentTitles header={'Featured Vehicles'} content={'Explore our selection of premium vehicles available for your next adventure.'}/>
      <div className='flex justify-center'>
        <div className='grid grid-cols-[1fr_1fr_1fr] gap-y-15  gap-x-10'>
        {
        dummyCarData.map((items, index) => {
          return <Car key={index} id={items._id} image={items.image} category={items.category} model={items.model} year={items.year} transmission={items.transmission} brand={items.brand} fuel_type={items.fuel_type} pricePerDay={items.pricePerDay} location={items.location} seating_capacity={items.seating_capacity}/>
        })
      }
      </div>
      </div>
      <FooterHero/>
      <RecurrentTitles header={'What Our Customers Say'} content={'Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.'}/>
      <FeedBack/>
      <RecurrentTitles header={'Never Miss a Deal!'} content={'Subscribe to get the latest offers, new arrivals, and exclusive discounts'}/>
      <NewsLetter/>
      
    </div>
  )
}

export default Home
