import React, { useState } from 'react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { DeanCard, PeopleGrid } from '../shared/amc/blocks'
import { MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const DEPARTMENTS = [
  'Anatomy', 'Physiology', 'Biochemistry', 'Pharmacology', 'Microbiology', 'Pathology', 'Forensic Medicine',
  'Community Medicine', 'General Medicine', 'General Surgery', 'Obstetrics & Gynaecology', 'Pediatrics',
  'Orthopedics', 'Ophthalmology', 'Otorhinolaryngology',
]

export default function Faculty(props: Props) {
  const { onNavigate } = { ...args, ...props }
  const [dept, setDept] = useState(DEPARTMENTS[0])
  return (
    <SitePage route="faculty" onNavigate={onNavigate}>
      <PageHero label="Academics" title="Our *Faculty*" intro="Experienced, accessible teachers who know every student by name." crumbs={['Academics', 'Faculty']} />

      <Section>
        <DeanCard />
      </Section>

      <Section alt>
        <Reveal>
          <SectionLabel>Faculty strength</SectionLabel>
          <p className="mt-5 max-w-4xl text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] sm:text-[30px]">
            AMC has more than sufficient qualified faculty.{' '}
            <span className="text-muted">We meet the regulator's staff-to-student ratio norms, so every student has access to the teachers they need.</span>
          </p>
        </Reveal>
      </Section>

      <Section>
        <SectionLabel>By department</SectionLabel>
        <MixedHeading text="Meet the *teachers*" className="mt-3" />
        <div role="tablist" aria-label="Departments" className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {DEPARTMENTS.map((d) => (
            <button
              key={d} role="tab" aria-selected={dept === d} onClick={() => setDept(d)}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-150 ${dept === d ? 'bg-ink text-white' : 'bg-surface text-body hover:text-ink'}`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="mt-8" role="tabpanel" aria-label={dept}>
          <PeopleGrid count={4} label={`Name · ${dept} · Qualification`} />
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}
