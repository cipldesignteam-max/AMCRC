import React from 'react'

import { SitePage } from '../shared/amc/SiteShell'
import { ScrollProgress } from '../shared/amc/ui'
import { type Navigate } from '../shared/amc/site'
import { HomeHero } from './components/HomeHero'
import { Recognition } from './components/Recognition'
import { AboutBento } from './components/AboutBento'
import { WhyAMC } from './components/WhyAMC'
import { WhyMauritius } from './components/WhyMauritius'
import { Curriculum } from './components/Curriculum'
import { HospitalMap } from './components/HospitalMap'
import { CampusJourney } from './components/CampusJourney'
import { AlumniStories } from './components/AlumniStories'
import { AdmissionSteps } from './components/AdmissionSteps'
import { Compare } from './components/Compare'
import { FAQ } from './components/FAQ'
import { Blog } from './components/Blog'

type Props = { onNavigate?: Navigate }

export default function Home({ onNavigate }: Props) {
  const go: Navigate = (r) => onNavigate?.(r)
  return (
    <SitePage route="home" onNavigate={onNavigate} assistant>
      <ScrollProgress />
      <HomeHero go={go} />
      <Recognition />
      <AboutBento go={go} />
      <WhyAMC />
      <WhyMauritius />
      <Curriculum go={go} />
      <HospitalMap />
      <div id="campus"><CampusJourney go={go} /></div>
      <AlumniStories />
      <AdmissionSteps go={go} />
      <Compare />
      <FAQ />
      <Blog />
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

