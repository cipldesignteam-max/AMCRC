import React from 'react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { FeeCards } from '../shared/amc/blocks'
import { MixedHeading, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Fees(props: Props) {
  const { audience, onNavigate } = { ...args, ...props }
  return (
    <SitePage route="fees" onNavigate={onNavigate}>
      <PageHero label="Admissions" title="Fees & *Payments*" intro="Every cost of studying at AMC, set out clearly." crumbs={['Admissions', 'Fees']} />

      <Section>
        <FeeCards key={audience} go={onNavigate} initial={audience as 'mauritian' | 'international'} />
      </Section>

      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel>Full breakdown</SectionLabel>
            <MixedHeading text="Every fee, *in one table*" className="mt-3" />
          </div>
          <span className="rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-ink shadow-soft">Fees shown are for Mauritian students</span>
        </div>
        <div className="mt-8 overflow-x-auto rounded-[24px] bg-white shadow-soft">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[15px] text-body">
                <th className="px-6 py-4 font-medium">Item</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Terms</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([item, amt, terms]) => (
                <tr key={item} className="border-b border-line last:border-0">
                  <td className="px-6 py-4 font-medium">{item}</td>
                  <td className="whitespace-nowrap px-6 py-4">{amt}</td>
                  <td className="px-6 py-4 text-body">{terms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-6 space-y-2 text-sm text-body">
          <li>· Hostel stay is compulsory for the first 2 semesters.</li>
          <li>· A financial agreement covering your payment plan is signed at admission.</li>
        </ul>
      </Section>
    </SitePage>
  )
}

export const args = {
  audience: 'mauritian',
}

export const argTypes = {
  audience: { control: 'radio', options: ['mauritian', 'international'] },
}

const ROWS = [
  ['Tuition', 'MUR 161,000 / term', '2 terms a year, paid annually; 10 terms in total. Includes exam & affiliation fees, registration, lab & ICT.'],
  ['Accommodation', 'MUR 7,000 / month', 'Payable in advance'],
  ['Food', 'MUR 5,000 / month', 'Payable in advance'],
  ['Transport', 'MUR 4,000 / month', 'Required; payable in advance'],
  ['Resit fee', 'MUR 3,000', 'Per subject'],
  ['Caution money', 'MUR 100,000', 'One-time; refundable on completion after dues are cleared'],
]
