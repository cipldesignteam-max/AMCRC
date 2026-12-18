import React, { useState } from 'react'
import {
  Building, Compass, FlaskConical, HeartPulse, MapPin, Microscope, MonitorPlay, Palmtree, Utensils, Waves, Wifi,
} from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Gallery, campusSet } from '../shared/amc/blocks'
import { CountUp, FramedVisual, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import { IMG, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const TABS = {
  College: campusSet([1, 5, 9, 25, 27], 'College'),
  Laboratory: campusSet([2, 8, 13, 14, 16, 17, 19, 21], 'Laboratory'),
  Classroom: campusSet([4, 7, 10, 11, 12, 15, 20], 'Classroom'),
  Auditorium: campusSet([22, 23], 'Auditorium'),
}
type Tab = keyof typeof TABS

export default function Campus(props: Props) {
  const { onNavigate, galleryTab } = { ...args, ...props }
  const [tab, setTab] = useState<Tab>(galleryTab as Tab)
  return (
    <SitePage route="campus" onNavigate={onNavigate}>
      <PageHero label="About AMC" title="Life on *Campus*" intro="A green campus in Montagne Blanche, with clinical training at Flacq." crumbs={['About', 'The Campus']} image={IMG.campus(1)} />

      {/* Location */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>Location</SectionLabel>
            <MixedHeading text="Two sites, *one journey*" className="mt-3" />
            <div className="mt-8 space-y-4">
              <div className="flex gap-4 rounded-[20px] bg-surface p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">Sans Souci Road, Montagne Blanche</p>
                  <p className="mt-1 text-sm text-body">Pre-clinical and para-clinical departments.</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-[20px] bg-surface p-5">
                <HeartPulse className="mt-0.5 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">Flacq</p>
                  <p className="mt-1 text-sm text-body">Clinical facilities and the teaching hospital.</p>
                </div>
              </div>
            </div>
          </div>
          <FramedVisual inner="overflow-hidden">
            <iframe
              title="Map of Anna Medical College, Montagne Blanche"
              src="https://www.google.com/maps?q=Anna+Medical+College+Montagne+Blanche+Mauritius&output=embed"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[18px] border-0"
            />
          </FramedVisual>
        </div>
      </Section>

      {/* Facilities bento */}
      <Section alt>
        <SectionLabel>Facilities</SectionLabel>
        <MixedHeading text="Everything you need, *on site*" className="mt-3" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.03} className={`h-full ${i === 0 ? 'sm:col-span-2' : ''}`}>
              <div className={`flex h-full flex-col rounded-[24px] p-6 ${i === 0 ? 'bg-ink text-white' : 'bg-white shadow-soft'}`}>
                <span className={`flex size-10 items-center justify-center rounded-xl ${i === 0 ? 'bg-lime text-ink' : 'bg-surface'}`}><f.icon className="size-[18px]" strokeWidth={1.75} /></span>
                <p className={`mt-auto pt-8 font-semibold leading-snug ${i === 0 ? 'text-xl' : 'text-[17px]'}`}>{f.title}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Labs + library */}
      <Section>
        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-[24px] bg-surface p-7 sm:p-9">
              <SectionLabel>Laboratories</SectionLabel>
              <MixedHeading as="h3" text="Hands-on from *the first semester*" className="mt-3 !text-2xl sm:!text-3xl" />
              <ul className="mt-6 flex flex-wrap gap-2">
                {['Pathology', 'Microbiology', 'Pharmacology', 'Forensic Medicine'].map((l) => (
                  <li key={l} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold"><FlaskConical className="size-4 text-brand" />{l}</li>
                ))}
              </ul>
              <ul className="mt-6 space-y-2.5 text-[17px] text-body">
                <li className="flex gap-3"><Microscope className="size-5 shrink-0 text-ink" />An individual microscope for every student.</li>
                <li className="flex gap-3"><Compass className="size-5 shrink-0 text-ink" />Organ models and a full-body model.</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="h-full">
            <div className="frame-sky flex h-full flex-col rounded-[24px] p-7 sm:p-9">
              <p className="font-serif text-lg italic text-ink/80">[ Library ]</p>
              <p className="mt-auto pt-10 text-6xl font-semibold tracking-tight text-ink"><CountUp to={7500} suffix="+" /></p>
              <p className="mt-2 font-semibold text-ink">medical books</p>
              <p className="mt-1 text-sm text-ink/80">A large reading hall and an e-library.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Gallery */}
      <Section alt>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Gallery</SectionLabel>
            <MixedHeading text="Take a *look around*" className="mt-3" />
          </div>
          <div role="tablist" aria-label="Gallery" className="flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-soft">
            {(Object.keys(TABS) as Tab[]).map((t) => (
              <button
                key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold transition-colors duration-150 ${tab === t ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10" role="tabpanel" aria-label={tab}><Gallery key={tab} images={TABS[tab]} /></div>
      </Section>
    </SitePage>
  )
}

export const args = { galleryTab: 'College' }
export const argTypes = { galleryTab: { control: 'radio', options: Object.keys(TABS) } }

const FACILITIES = [
  { icon: Palmtree, title: 'Spacious green campus with parking and seating' },
  { icon: MonitorPlay, title: 'Smart-board classrooms with interactive multimedia' },
  { icon: Wifi, title: 'Wi-Fi across the grounds' },
  { icon: Building, title: 'Administrative block: Dean’s office and allied departments' },
  { icon: Utensils, title: 'Mess' },
  { icon: HeartPulse, title: 'Clinical skills & simulation labs' },
  { icon: Compass, title: 'Student activity, counselling & career guidance' },
  { icon: Waves, title: 'Nearby beaches and hiking trails' },
]
