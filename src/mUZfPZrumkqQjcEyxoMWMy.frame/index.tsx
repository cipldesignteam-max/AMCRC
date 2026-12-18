import React from 'react'
import { CalendarCheck, FileCheck2, Languages, Trophy } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { FAQAccordion } from '../shared/amc/blocks'
import { Button, FramedVisual, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Requirements(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="requirements" onNavigate={onNavigate}>
      <PageHero label="Admissions" title="Admission *Requirements*" intro="What you need to apply for the MBBS programme at AMC." crumbs={['Admissions', 'Requirements']} />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK.map((q, i) => (
            <Reveal key={q.title} delay={i * 0.04} className="h-full">
              <div className={`flex h-full flex-col rounded-[24px] p-6 ${i === 1 ? 'bg-ink text-white' : 'bg-surface'}`}>
                <q.icon className={`size-5 ${i === 1 ? 'text-lime' : 'text-brand'}`} strokeWidth={1.75} />
                <p className="mt-6 text-2xl font-medium tracking-tight">{q.title}</p>
                <p className={`mt-auto pt-2 text-sm ${i === 1 ? 'text-white/70' : 'text-body'}`}>{q.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section alt>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionLabel>A-Level route</SectionLabel>
            <MixedHeading text="Three passes, *one sitting*" className="mt-3" />
            <p className="mt-4 text-body">
              3 A-Level passes at one sitting, including 2 science subjects, with a minimum of 21 points on the Medical Council of Mauritius scale.
            </p>
            <div className="mt-8 rounded-[18px] border-2 border-lime bg-white p-5">
              <p className="text-sm font-medium">Example</p>
              <p className="mt-1 text-sm text-body">A (9) + B (8) + E (4) = 21 points. Meets the minimum.</p>
            </div>
          </div>
          <FramedVisual inner="overflow-hidden">
            <table className="w-full text-left text-sm">
              <caption className="px-5 pt-5 text-left text-[15px] font-semibold text-body">Medical Council of Mauritius grading scale</caption>
              <thead>
                <tr className="border-b border-line text-[15px] text-body">
                  <th className="px-5 py-3 font-medium">Grade</th><th className="px-5 py-3 font-medium">Marks</th><th className="px-5 py-3 text-right font-medium">Points</th>
                </tr>
              </thead>
              <tbody>
                {SCALE.map(([g, m, p]) => (
                  <tr key={g} className="border-b border-line last:border-0">
                    <td className="px-5 py-3.5 font-medium">{g}</td><td className="px-5 py-3.5 text-body">{m}</td><td className="px-5 py-3.5 text-right font-medium">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FramedVisual>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionLabel>Other routes</SectionLabel>
            <MixedHeading text="Other qualifying *routes*" className="mt-3" />
            <p className="mt-4 text-body">Foreign students must also meet the regulations of their home country or intended country of practice.</p>
          </div>
          <FAQAccordion items={ROUTES} defaultOpen={null} />
        </div>
      </Section>

      <Section alt>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-[24px] bg-white p-7 shadow-soft">
            <Languages className="size-5 text-brand" />
            <h3 className="mt-4 text-xl font-semibold">English language</h3>
            <p className="mt-2 text-body">An O-Level English credit plus an AS-Level General Paper pass, or equivalent.</p>
            <p className="mt-3 text-body">Otherwise: <span className="font-medium text-ink">IELTS 7.0</span>, or <span className="font-medium text-ink">TOEFL 550</span> (paper-based) / <span className="font-medium text-ink">79</span> (internet-based).</p>
          </div>
          <div className="flex flex-col rounded-[24px] bg-white p-7 shadow-soft">
            <FileCheck2 className="size-5 text-brand" />
            <h3 className="mt-4 text-xl font-semibold">Documents</h3>
            <p className="mt-2 text-body">The original certificate, or a certified true copy, of the required passes.</p>
            <div className="mt-auto pt-6"><Button variant="dark" onClick={() => onNavigate?.('process')}>See the admission process</Button></div>
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const QUICK = [
  { icon: CalendarCheck, title: 'Age 17+', desc: 'By 31 December of the admission year' },
  { icon: Trophy, title: '21+ points', desc: 'At A-Level, on the MCM scale' },
  { icon: Languages, title: 'IELTS 7.0', desc: 'Or TOEFL 79 iBT / 550 paper' },
  { icon: FileCheck2, title: 'Certified documents', desc: 'Originals or certified true copies' },
]

const SCALE = [['A+', '90–100', '10'], ['A', '80–89', '9'], ['B', '70–79', '8'], ['C', '60–69', '7'], ['D', '50–59', '6'], ['E', '40–49', '4']]

const ROUTES = [
  { q: '10+2 / ISC', a: 'Physics, Chemistry, Biology and Maths or other electives, plus core English. One year of pre-professional training is needed if the content differs.' },
  { q: 'Indian Intermediate Science / pre-medical exam', a: 'With Physics, Chemistry and Biology, including practicals, and English.' },
  { q: 'First year of a 3-year university degree', a: 'With Physics, Chemistry and Biology and practicals. It must be a university examination.' },
  { q: 'B.Sc. from an Indian university', a: 'With 2 or more of Physics, Chemistry and Biology, plus an earlier qualification covering those subjects and English.' },
  { q: 'Equivalent examinations', a: 'Any examination judged equivalent to the Indian Intermediate Science examination.' },
]
