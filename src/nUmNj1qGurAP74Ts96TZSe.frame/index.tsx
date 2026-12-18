import React from 'react'
import { ArrowUpRight, Award } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { AccreditorLogo } from '../shared/amc/blocks'
import { Button, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Accreditations(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="approval" onNavigate={onNavigate}>
      <PageHero label="About AMC" title="Accreditations & *Recognition*" intro="The bodies that authorise, award and list AMC's MBBS." crumbs={['About', 'Accreditations']} />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BODIES.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.03} className={`h-full ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <article className={`flex h-full flex-col rounded-[24px] p-7 ${i === 0 ? 'frame-sky text-ink' : 'bg-surface'}`}>
                <div className="flex h-20 w-36 items-center justify-center rounded-[16px] bg-white px-4 shadow-soft">
                  <AccreditorLogo id={b.logo} className="h-12" />
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug">{b.name}</h3>
                <p className={`mt-2 text-[17px] ${i === 0 ? 'text-ink/80' : 'text-body'}`}>{b.desc}</p>
                <div className="mt-auto pt-6">
                  {b.href ? (
                    <a href={b.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand hover:underline">
                      {b.linkLabel} <ArrowUpRight className="size-4" />
                    </a>
                  ) : b.linkLabel ? (
                    <span className="inline-flex min-h-11 items-center text-sm font-medium text-body">[{b.linkLabel}]</span>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section alt>
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-12">
            <div className="dot-grid absolute inset-0 opacity-[0.08]" aria-hidden />
            <Award className="relative size-8 text-lime" strokeWidth={1.5} />
            <MixedHeading text="Graduates are eligible to sit *USMLE, LMCC and MRCP*" light className="relative mt-6" />
            <p className="relative mt-4 text-white/70">As well as FMGE / NEXT for graduates returning to practise in India.</p>
          </div>
          <div>
            <SectionLabel>Affiliations</SectionLabel>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {AFFILIATIONS.map((a) => (
                <li key={a} className="flex min-h-14 items-center gap-3 text-[17px] font-medium">
                  <span className="size-2 rounded-full bg-lime ring-4 ring-lime/30" />{a}
                </li>
              ))}
            </ul>
            <Button variant="dark" className="mt-8" onClick={() => onNavigate?.('requirements')}>Check the requirements</Button>
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const BODIES: { short: string; logo: string; name: string; desc: string; href?: string; linkLabel?: string }[] = [
  { short: 'TEC', logo: 'TEC', name: 'Tertiary Education Commission (TEC), Govt. of Mauritius', desc: 'Authorised AMC to run the MBBS programme, effective 8 February 2012.' },
  { short: 'UTM', logo: 'UTM', name: 'University of Technology, Mauritius (UTM)', desc: 'The awarding university of the MBBS degree.', linkLabel: 'Link: UTM certificate image' },
  { short: 'MCI / NMC', logo: 'MCI', name: 'MCI / NMC', desc: 'Recognition listing.', href: 'https://www.mciindia.org', linkLabel: 'mciindia.org' },
  { short: 'WHO', logo: 'WHO', name: 'World Health Organization', desc: 'Listed in the World Directory of Medical Schools.', href: 'https://www.wdoms.org', linkLabel: 'WDOMS listing' },
  { short: 'SAQA', logo: 'SAQA', name: 'SAQA', desc: 'South African Qualifications Authority.', href: 'https://www.saqa.org.za', linkLabel: 'saqa.org.za' },
  { short: 'ECFMG', logo: 'ECFMG', name: 'ECFMG', desc: 'Recognition listing.', href: 'https://www.ecfmg.org', linkLabel: 'ecfmg.org' },
  { short: 'GAME', logo: 'GAME', name: 'GAME', desc: 'Recognition listing.', href: 'https://www.game-cme.org', linkLabel: 'game-cme.org' },
]

const AFFILIATIONS = ['Medical Council of Mauritius', 'World Health Organization', 'Tertiary Education Commission', 'University of Technology, Mauritius']
