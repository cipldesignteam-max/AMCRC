import React from 'react'
import { FileSignature, Receipt } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { FramedVisual, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function RefundPolicy(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="refund" onNavigate={onNavigate}>
      <PageHero label="Admissions" title="Refund *Policy*" intro="How and when fees can be refunded." crumbs={['Admissions', 'Refund Policy']} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionLabel>How to request</SectionLabel>
            <MixedHeading text="Requesting a *refund*" className="mt-3" />
            <FramedVisual className="mt-8" inner="space-y-5 p-6">
              <div className="flex gap-4">
                <FileSignature className="size-5 shrink-0 text-brand" />
                <p className="text-[17px]">Submit a <span className="font-semibold">written request</span> at the registration office.</p>
              </div>
              <div className="flex gap-4">
                <Receipt className="size-5 shrink-0 text-brand" />
                <p className="text-[17px]">Attach the <span className="font-semibold">original fee receipt</span>.</p>
              </div>
              <p className="rounded-[12px] bg-alt p-4 text-sm text-body">Refunds are made only after all dues are cleared.</p>
            </FramedVisual>
          </div>

          <ol className="space-y-4">
            {STAGES.map((s, i) => (
              <Reveal key={s.when} delay={i * 0.05}>
                <li className="grid gap-4 rounded-[24px] bg-surface p-6 sm:grid-cols-[150px_1fr]">
                  <div>
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-lime text-sm font-semibold">{i + 1}</span>
                    <p className="mt-3 text-sm font-semibold">{s.when}</p>
                  </div>
                  <div>
                    <p className="text-xl font-semibold tracking-tight">{s.outcome}</p>
                    {s.note && <p className="mt-1 text-sm text-body">{s.note}</p>}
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

const STAGES = [
  { when: 'Before classes begin', outcome: 'Tuition refunded, minus USD 2,000' },
  { when: 'Within the first month of classes', outcome: 'First instalment is non-refundable' },
  { when: 'After one month of classes', outcome: 'Full fees payable under the agreed plan', note: 'The hostel fee is excluded.' },
]
