import React from 'react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { DeanCard, PeopleGrid } from '../shared/amc/blocks'
import { MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Administration(props: Props) {
  const { onNavigate, teamSize } = { ...args, ...props }
  return (
    <SitePage route="admin" onNavigate={onNavigate}>
      <PageHero label="About AMC" title="Our *Administration*" intro="Experienced doctors and professionals, coordinating teaching and quality." crumbs={['About', 'Administration']} />

      <Section>
        <Reveal>
          <SectionLabel>Leadership</SectionLabel>
          <p className="mt-5 max-w-4xl text-[26px] font-medium leading-[1.25] tracking-[-0.01em] sm:text-[30px]">
            AMC is run by experienced doctors and professionals.{' '}
            <span className="text-muted">The administration coordinates the activities of the faculty and oversees quality control across the college.</span>
          </p>
        </Reveal>
      </Section>

      <Section alt>
        <DeanCard />
      </Section>

      <Section>
        <SectionLabel>Team</SectionLabel>
        <MixedHeading text="The administration *team*" className="mt-3" />
        <p className="mt-4 max-w-md text-body">Profiles of the administration team will be added here.</p>
        <div className="mt-10"><PeopleGrid count={teamSize} label="Name · Designation" /></div>
      </Section>
    </SitePage>
  )
}

export const args = { teamSize: 4 }
export const argTypes = { teamSize: { control: { type: 'range', min: 2, max: 12, step: 1 } } }
