import React from 'react'
import  Hero  from '../components/Hero'
import About from '../components/About'
import Roles from '../components/Roles'
import RecruitmentRules from '../components/RecruitmentRules'
import ApplyCTA from '../components/ApplyCTA'
import TeamCarousel from '../components/Team'

function Home() {
  return (
    <main className="bg-richBlack">
      <Hero />
      <div id="about"><About /></div>
      <div id="roles"><Roles /></div>
      <RecruitmentRules/>
      {/* <TeamCarousel/> */}
      <ApplyCTA/>
    </main>
  )
}

export default Home