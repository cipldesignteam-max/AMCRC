import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Languages, PiggyBank, Plane, ShieldCheck, Sun, Utensils } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Button, EASE, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import { IMG, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function LivingInMauritius(props: Props) {
  const { onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()
  return (
    <SitePage route="mauritius" onNavigate={onNavigate}>
      <PageHero label="Students" title="Living in *Mauritius*" intro="A safe, welcoming island to study medicine." crumbs={['Students', 'Living in Mauritius']} image={IMG.beach} />

      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Climate, with temperature bars */}
          <Reveal className="h-full lg:col-span-2">
            <div className="frame-sky flex h-full flex-col rounded-[24px] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white"><Sun className="size-[18px]" strokeWidth={1.75} /></span>
                <h3 className="text-xl font-semibold">Climate</h3>
              </div>
              <p className="mt-3 text-ink/80">Mild all year round.</p>
              <div className="mt-8 space-y-5 rounded-[18px] bg-white p-5">
                {CLIMATE.map((c, i) => (
                  <div key={c.season}>
                    <div className="flex justify-between text-sm"><span className="font-semibold">{c.season}</span><span className="text-body">about {c.lo}–{c.hi}°C</span></div>
                    <div className="relative mt-2 h-2.5 rounded-full bg-surface">
                      <motion.div
                        className={`absolute inset-y-0 rounded-full ${i === 0 ? 'bg-lime' : 'bg-sky'}`}
                        style={{ left: `${((c.lo - 10) / 30) * 100}%` }}
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${((c.hi - c.lo) / 30) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
                <div className="flex justify-between text-[13px] text-muted"><span>10°C</span><span>25°C</span><span>40°C</span></div>
              </div>
            </div>
          </Reveal>

          {/* Safety: dark card */}
          <Reveal delay={0.04} className="h-full">
            <div className="flex h-full flex-col rounded-[24px] bg-ink p-7 text-white">
              <span className="flex size-10 items-center justify-center rounded-xl bg-lime text-ink"><ShieldCheck className="size-[18px]" strokeWidth={1.75} /></span>
              <h3 className="mt-auto pt-10 text-xl font-semibold">Safety</h3>
              <p className="mt-2 text-white/75">A safe place to live, free from many diseases common in sub-tropical countries.</p>
            </div>
          </Reveal>

          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={0.06 + i * 0.03} className="h-full">
              <div className="flex h-full flex-col rounded-[24px] bg-surface p-7">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white"><c.icon className="size-[18px]" strokeWidth={1.75} /></span>
                <h3 className="mt-8 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-body">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section alt>
        <div className="flex flex-col items-center text-center">
          <SectionLabel>Next steps</SectionLabel>
          <MixedHeading text="Find your *home away from home*" className="mt-3 max-w-xl" />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button onClick={() => onNavigate?.('housing')}>Student Housing</Button>
            <Button variant="white" onClick={() => onNavigate?.('activity')}>Student Activities</Button>
          </div>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const CLIMATE = [
  { season: 'Summer', lo: 25, hi: 33 },
  { season: 'Winter', lo: 17, hi: 25 },
]

const CARDS = [
  { icon: Languages, title: 'Language', desc: 'English and French are widely used. Hindi, Tamil and Telugu are also spoken.' },
  { icon: Utensils, title: 'Culture', desc: 'Diverse and harmonious, with hospitable people; Indian, Chinese, Creole and European cuisine; and a focus on renewable energy.' },
  { icon: PiggyBank, title: 'Cost', desc: 'Affordable education and living.' },
  { icon: Plane, title: 'Visa', desc: 'A fast-track student visa.' },
]
