import React from 'react'
import { Bus, CalendarClock, Clock, ShieldCheck, Soup, Users } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { FAQAccordion } from '../shared/amc/blocks'
import { Button, Float, FramedVisual, GlassCard, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function StudentHousing(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="housing" onNavigate={onNavigate}>
      <PageHero label="Students" title="Student *Housing*" intro="Safe, supervised hostels close to campus." crumbs={['Students', 'Student Housing']}>
        <Float className="mt-8">
          <GlassCard className="px-5 py-3"><p className="text-sm font-semibold">Triple-sharing · Fully furnished</p></GlassCard>
        </Float>
      </PageHero>

      {/* Key facts bento */}
      <Section>
        <SectionLabel>Key facts</SectionLabel>
        <MixedHeading text="What to *expect*" className="mt-3" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FACTS.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.04} className={`h-full ${i === 0 ? 'lg:row-span-2' : ''}`}>
              <div className={`flex h-full flex-col rounded-[24px] p-7 ${i === 0 ? 'bg-ink text-white' : i === 1 ? 'border-2 border-lime bg-white' : 'bg-surface'}`}>
                <span className={`flex size-10 items-center justify-center rounded-xl ${i === 0 ? 'bg-lime text-ink' : 'bg-white'} ${i === 1 ? '!bg-surface' : ''}`}><f.icon className="size-[18px]" strokeWidth={1.75} /></span>
                <p className={`mt-auto pt-8 font-semibold leading-snug ${i === 0 ? 'text-3xl tracking-tight' : 'text-lg'}`}>{f.title}</p>
                <p className={`mt-2 text-sm ${i === 0 ? 'text-white/70' : 'text-body'}`}>{f.desc}</p>
                {i === 0 && <Button className="mt-6 self-start" onClick={() => onNavigate?.('fees')}>See living costs</Button>}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Timings + rules */}
      <Section alt>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>Timings</SectionLabel>
            <MixedHeading text="Hostel *timings*" className="mt-3" />
            <FramedVisual className="mt-8" inner="p-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[14px] bg-alt p-4"><p className="text-[15px] text-body">Weekdays, back by</p><p className="text-2xl font-semibold">7:00 p.m.</p></div>
                <div className="rounded-[14px] bg-alt p-4"><p className="text-[15px] text-body">Weekends, back by</p><p className="text-2xl font-semibold">7:30 p.m.</p></div>
              </div>
              <ul className="mt-5 divide-y divide-line">
                {TIMINGS.map((t) => (
                  <li key={t} className="flex gap-3 py-3 text-[17px]"><Clock className="mt-0.5 size-4 shrink-0 text-brand" />{t}</li>
                ))}
              </ul>
            </FramedVisual>
          </div>
          <div>
            <SectionLabel>Rules</SectionLabel>
            <MixedHeading text="Hostel *rules*" className="mt-3" />
            <div className="mt-8"><FAQAccordion items={RULES} defaultOpen={null} /></div>
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const FACTS = [
  { icon: CalendarClock, title: 'Compulsory for the first 2 semesters', desc: 'Hostel stay is required in the first year, unless an exception is granted.' },
  { icon: Users, title: 'First-deposit, first-served', desc: 'Rooms are allocated in order of deposit, so apply early.' },
  { icon: Bus, title: 'Near campus', desc: 'With organised transport.' },
  { icon: ShieldCheck, title: 'Mess, 24-hour security, maintenance', desc: 'Day-to-day needs are looked after.' },
  { icon: Soup, title: 'Continental & Indian food', desc: 'Served in the hostel mess.' },
]

const TIMINGS = [
  'No leaving the hostel before 6 a.m.',
  'Late entry needs the Warden’s permission.',
  'No staying in the hostel during class hours without written permission.',
  'Visitors only in the visitors’ area, with permission.',
  'Nights out only when parents visit, with approval.',
]

const RULES = [
  { q: 'Instructions', a: 'Follow the instructions of the Warden and the Dean.' },
  { q: 'Smoking and alcohol', a: 'Smoking and alcohol are not permitted.' },
  { q: 'Neighbourhood and cleanliness', a: 'Respect the neighbourhood, and keep rooms and common areas clean.' },
  { q: 'Guests staying over', a: 'Parents and relatives may not stay in the hostel.' },
  { q: 'Inspections', a: 'Rooms may be inspected.' },
  { q: 'Local culture', a: 'Activities against local culture lead to removal from the hostel.' },
  { q: 'Electrical appliances', a: 'Personal electrical appliances are not permitted.' },
  { q: 'Damage', a: 'Residents are liable for any damage. No nailing into or damaging walls.' },
  { q: 'Common facilities', a: 'Misuse of common facilities means losing access to them.' },
]
