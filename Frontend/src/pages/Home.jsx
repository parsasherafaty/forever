import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import Policy from '../components/Policy'
import NewLetterBox from '../components/NewLetterBox'

const Home = () => {
  return (
    <>
    <Hero/>
    <LatestCollection/>
    <BestSeller/>
    <Policy/>
    <NewLetterBox/>
    </>
  )
}

export default Home