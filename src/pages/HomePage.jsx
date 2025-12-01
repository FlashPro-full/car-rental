import React from 'react'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import FeatureCards from '../components/FeatureCards'
import './HomePage.css'

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <FeatureCards />
    </div>
  )
}

export default HomePage

