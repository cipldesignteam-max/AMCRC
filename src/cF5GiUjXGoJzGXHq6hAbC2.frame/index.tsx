import React from 'react'
import { Compass, HeartHandshake } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Button, FramedVisual, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function MissionVision(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="mission" onNavigate={onNavigate}>
      <PageHero label="About AMC" title="Mission & *Vision*" intro="What we train our doctors for." crumbs={['About', 'Mission & Vision']} />

      <Section>
        <Reveal className="text-center">
          <SectionLabel>Our Vision</SectionLabel>
          <blockquote className="mx-auto mt-6 max-w-4xl text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[40px] lg:text-[52px]">
            “To achieve global standards in{' '}
            <em className="font-serif font-medium italic tracking-normal text-brand">human development</em>{' '}
            and excellence in{' '}
            <em className="font-serif font-medium italic tracking-normal text-brand">education and healthcare</em>.”
          </blockquote>
        </Reveal>
      </Section>

      <Section alt>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel>Our Mission</SectionLabel>
            <MixedHeading text="Physicians who *think and care*" className="mt-3" />
            <p className="mt-4 max-w-sm text-body">Our mission is to graduate physicians with two commitments at their core.</p>
            <Button variant="dark" className="mt-8" onClick={() => onNavigate?.('curriculum')}>Explore the curriculum</Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {MISSION.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.06} className="h-full">
                {i === 0 ? (
                  <FramedVisual className="h-full" inner="flex h-full flex-col p-7">
                    <MissionBody m={m} />
                  </FramedVisual>
                ) : (
                  <div className="flex h-full flex-col rounded-[24px] bg-ink p-7 text-white">
                    <MissionBody m={m} dark />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

function MissionBody({ m, dark = false }: { m: (typeof MISSION)[number]; dark?: boolean }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className={`font-serif text-5xl italic ${dark ? 'text-lime' : 'text-brand'}`}>{m.n}</span>
        <m.icon className={`size-6 ${dark ? 'text-white/70' : 'text-ink'}`} strokeWidth={1.5} />
      </div>
      <p className={`mt-auto pt-12 text-lg leading-snug ${dark ? 'text-white' : 'text-ink'}`}>{m.text}</p>
    </>
  )
}

export const args = {}
export const argTypes = {}

const MISSION = [
  { n: '01', icon: Compass, text: 'Physicians who understand the principles of modern medical sciences and apply critical thinking to clinical decision-making.' },
  { n: '02', icon: HeartHandshake, text: 'Physicians committed to the ethical and social principles of the profession, with a commitment to lifelong learning.' },
]
