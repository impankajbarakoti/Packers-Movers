import React from 'react'
import AboutHero from '../Components/AboutHero'
import AboutSection from '../Components/AboutSection'
import AboutSection2 from '../Components/AboutSection2'
import StatsSection from '../Components/StatsSection2'
import LatestWork from '../Components/LatestWork'
import TeamSection from '../Components/TeamSection'
import CallToAction from '../Components/CallToAction'

const AboutUs = () => {
  return (
    <div>
      <AboutHero />
      <AboutSection />
      <AboutSection2 />
      <StatsSection />
      <LatestWork />
      <TeamSection />
      <CallToAction/>
    </div>
  )
}

export default AboutUs
