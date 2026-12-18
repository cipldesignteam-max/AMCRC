import React from 'react'
import { BookOpenCheck, ClipboardCheck, MapPin, Stethoscope, Users } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Button, Float, FramedVisual, MixedHeading, Photo, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import { HOSPITALS, IMG, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function WhyAMC(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="advantages" onNavigate={onNavigate}>
      <PageHero label="About AMC" title="Why *AMC?*" intro="Small classes, accessible faculty and real clinical exposure from the start." crumbs={['About', 'Why AMC?']} />

      {/* Big statement */}
      <Section>
        <Reveal>
          <SectionLabel>Our approach</SectionLabel>
          <p className="mt-5 max-w-4xl text-[26px] font-semibold leading-[1.25] tracking-[-0.01em] sm:text-[30px]">
            Critical clinical decision-making skills are developed from the start.{' '}
            <span className="text-muted">
              Through mentorship and training programmes, and affiliations with several Mauritian hospitals, students learn medicine as it is practised.
            </span>
          </p>
        </Reveal>
        <div className="mt-10 flex items-center gap-3 rounded-[18px] bg-surface p-5 sm:w-fit sm:pr-8">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white"><Stethoscope className="size-[18px]" strokeWidth={1.75} /></span>
          <p className="text-sm text-body"><span className="font-semibold text-ink">Clinical exposure from day one,</span> led by the teaching hospital at Flacq.</p>
        </div>
      </Section>

      {/* Alternating rows */}
      <Section alt>
        <div className="space-y-20 lg:space-y-28">
          {ROWS.map((r, i) => (
            <div key={r.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative pb-8 sm:pb-0">
                  <FramedVisual inner="overflow-hidden">
                    <Photo src={IMG.campus(r.img)} alt={r.alt} className="aspect-[4/3] w-full rounded-[18px]" />
                  </FramedVisual>
                  <Float className={`absolute -bottom-2 sm:-bottom-5 ${i % 2 === 1 ? 'right-4 sm:-right-5' : 'left-4 sm:-left-5'}`} offset={i * 0.6}>
                    <div className="rounded-[14px] border-2 border-lime bg-white px-4 py-3 shadow-float">
                      <p className="text-sm font-semibold">{r.chip}</p>
                    </div>
                  </Float>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <span className="flex size-11 items-center justify-center rounded-xl bg-white shadow-soft"><r.icon className="size-5" strokeWidth={1.75} /></span>
                <MixedHeading text={r.title} className="mt-5" />
                <ul className="mt-6 space-y-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[17px] leading-relaxed text-body">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky" />{p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      {/* Hospitals */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Clinical Training</SectionLabel>
            <MixedHeading text="Our associated *hospitals*" className="mt-3 max-w-xl" />
          </div>
          <p className="max-w-sm text-body">Clinical training in Mauritius government hospitals, led by the multi-specialty teaching hospital at Flacq.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOSPITALS.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.04} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-surface">
                <Photo src={IMG.hospital(h.img)} alt={h.name} className="aspect-[16/10] w-full" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{h.name}</h3>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-brand">{h.specialty}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-body"><MapPin className="size-3" />{h.place}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          <div className="flex flex-col justify-between rounded-[24px] bg-ink p-7 text-white">
            <p className="text-5xl font-semibold tracking-tight">5</p>
            <div>
              <p className="mt-6 text-lg font-semibold">associated hospitals</p>
              <p className="mt-1 text-sm text-white/70">Organised transport between campus and Flacq for hostel students.</p>
              <Button className="mt-6" onClick={() => onNavigate?.('curriculum')}>See the curriculum</Button>
            </div>
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const ROWS = [
  {
    icon: Users, img: 4, alt: 'Classroom at AMC', chip: 'Small lectures & labs',
    title: 'Small Class Makes a *Big Difference*',
    points: ['Lectures and labs are kept small.', 'More personal attention for every student.', 'A mutually supportive learning community.'],
  },
  {
    icon: BookOpenCheck, img: 10, alt: 'Students with faculty', chip: '“Each class feels like a family”',
    title: 'Good Student to *Faculty Ratio*',
    points: ['Selective admissions keep classes focused.', 'Faculty are accessible, and students are on first-name terms with them.', 'Each class feels like a family.'],
  },
  {
    icon: ClipboardCheck, img: 13, alt: 'Laboratory session', chip: 'Individual tutors',
    title: 'Preparation That Goes *Above & Beyond*',
    points: ['An end-of-term programme on frequently tested concepts.', 'Individual tutors to support each student.'],
  },
]
