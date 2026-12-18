import React from 'react'
import { CalendarClock } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Button, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Process(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="process" onNavigate={onNavigate}>
      <PageHero label="Admissions" title="Admission *Process*" intro="Six steps from your application to your seat at AMC." crumbs={['Admissions', 'Process']} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>How it works</SectionLabel>
            <MixedHeading text="From application *to enrolment*" className="mt-3" />
            <p className="mt-4 text-body">The Admissions Committee guides each step. The Dean's decision on admission is final.</p>
            <div className="mt-8 space-y-3">
              {DEADLINES.map((d) => (
                <div key={d.batch} className="flex items-center gap-4 rounded-[18px] bg-surface p-5">
                  <CalendarClock className="size-5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-medium">{d.batch}</p>
                    <p className="text-sm text-body">{d.closes}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="mt-8" onClick={() => onNavigate?.('application')}>Start your application</Button>
          </div>

          <ol className="relative">
            <span className="absolute bottom-6 left-[19px] top-6 w-0.5 bg-line" aria-hidden />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.04}>
                <li className="relative flex gap-5 pb-6 last:pb-0">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-medium text-ink ring-4 ring-white">{i + 1}</span>
                  <div className="flex-1 rounded-[20px] border border-line bg-white p-6">
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-body">{s.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const DEADLINES = [
  { batch: 'July batch', closes: 'Closes on the last working day of June' },
  { batch: 'September batch', closes: 'Closes on the last working day of August' },
]

const STEPS = [
  { title: 'Scrutiny of information', desc: 'The Admissions Committee reviews your courses, grades and suitability, and may request more documents.' },
  { title: 'Short listing', desc: 'Shortlisted candidates are notified of the date, time and place of the interview. AMC helps with visas.' },
  { title: 'Personal interview', desc: 'An informal interview in English. The committee then makes its recommendation to the Dean.' },
  { title: 'Dean approval', desc: 'The Dean finalises admissions. The Dean’s decision is final.' },
  { title: 'Medical fitness certificate', desc: 'Submitted soon after registration.' },
  { title: 'Enrolment', desc: 'Pay the prescribed fees by the deadline in your selection notice, or the admission is cancelled.' },
]
