import React from 'react'
import Rootlayout from '../layout/Rootlayout'
import Header from '../layout/Header'
import Hero from '../layout/Hero'
import FlashSale from '../layout/FlashSale'
import Category from '../layout/Category'
import BestSelling from '../layout/BestSelling'
import MusicExperience from '../layout/MusicExperience'
import OurProduct from '../layout/OurProduct'
import NewArrival from '../layout/NewArrival'
import Services from '../layout/Services'

const Home = () => {
  return (
    <>
      <Hero />
      <FlashSale/>
      <Category/>
      <BestSelling/>
      <MusicExperience/>
      <OurProduct/>
      <NewArrival/>
      <Services/>
    </>
  )
}

export default Home
