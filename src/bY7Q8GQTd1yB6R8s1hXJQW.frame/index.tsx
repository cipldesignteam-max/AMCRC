import React from 'react'
import { HandHeart, Network, Sparkles } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Gallery } from '../shared/amc/blocks'
import { MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import { IMG, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const PHOTOS = [1, 3, 5, ...Array.from({ length: 20 }, (_, k) => k + 9)].map((n) => ({ src: IMG.activity(n), alt: `Student activity ${n}` }))

export default function StudentActivities(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="activity" onNavigate={onNavigate}>
      <PageHero label="Students" title="Student *Activities*" intro="Life at AMC, beyond grades." crumbs={['Students', 'Student Activities']} image={IMG.students} />

      <Section>
        <Reveal>
          <SectionLabel>Beyond the classroom</SectionLabel>
          <p className="mt-5 max-w-4xl text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] sm:text-[30px]">
            AMC looks beyond grades, at passion, drive and humanitarian spirit.{' '}
            <span className="text-muted">Student groups are social and networking hubs, and philanthropic outlets for service projects.</span>
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p.t} className={`flex items-center gap-4 rounded-[20px] p-5 ${i === 1 ? 'bg-lime' : 'bg-surface'}`}>
              <span className="flex size-10 items-center justify-center rounded-xl bg-white"><p.icon className="size-[18px]" strokeWidth={1.75} /></span>
              <p className="font-medium">{p.t}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section alt>
        <SectionLabel>Gallery</SectionLabel>
        <MixedHeading text="Moments from *campus life*" className="mt-3" />
        <div className="mt-10"><Gallery images={PHOTOS} masonry /></div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const PILLARS = [
  { icon: Sparkles, t: 'Social hubs' },
  { icon: Network, t: 'Networking' },
  { icon: HandHeart, t: 'Service projects' },
]
