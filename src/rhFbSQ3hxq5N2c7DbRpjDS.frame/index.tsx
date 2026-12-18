import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Download, FileText, Globe2, ShieldCheck } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Button, EASE, Float, FramedVisual, GlassCard, MixedHeading, Reveal, Section, SectionLabel } from '../shared/amc/ui'
import type { Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Curriculum(props: Props) {
  const { onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()
  return (
    <SitePage route="curriculum" onNavigate={onNavigate}>
      <PageHero label="Academics" title="MBBS *Curriculum*" intro="A structured path from the basic sciences to the wards." crumbs={['Academics', 'Curriculum']}>
        <Float className="mt-8">
          <GlassCard className="px-5 py-3">
            <p className="text-sm font-medium">5 years · 10 semesters · 3 phases</p>
          </GlassCard>
        </Float>
      </PageHero>

      {/* Phase timeline */}
      <Section>
        <div className="text-center">
          <SectionLabel>Three phases</SectionLabel>
          <MixedHeading text="From the lab *to the ward*" className="mt-3" />
        </div>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-5 hidden h-1 rounded-full bg-line lg:block" aria-hidden>
            <motion.div
              className="h-full rounded-full bg-lime"
              initial={reduce ? false : { width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE }}
            />
          </div>
          <ol className="grid gap-6 lg:grid-cols-3">
            {PHASES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <li className="flex h-full flex-col">
                  <span className="relative z-10 flex size-11 items-center justify-center rounded-full bg-lime text-sm font-medium ring-4 ring-white">{i + 1}</span>
                  <FramedVisual className="mt-5 flex-1" inner="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-sky-pale px-3 py-1 text-xs font-medium text-brand">{p.tag}</span>
                      <span className="text-[15px] font-semibold text-body">{p.sem} semesters</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">{p.name}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {p.subjects.map((s) => (
                        <li key={s} className="rounded-full bg-alt px-3 py-1.5 text-[15px] font-semibold">{s}</li>
                      ))}
                    </ul>
                  </FramedVisual>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex gap-4 rounded-[18px] border-2 border-lime bg-white p-5">
          <ShieldCheck className="size-5 shrink-0 text-brand" />
          <p className="text-[17px]"><span className="font-medium">Progression rule:</span> <span className="text-body">pass all subjects, practical and theory, before moving to the next phase or receiving the degree.</span></p>
        </div>
      </Section>

      {/* Internship */}
      <Section alt>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel>After the course</SectionLabel>
            <MixedHeading text="Internship & *registration*" className="mt-3" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[24px] bg-white p-7 shadow-soft">
              <p className="text-sm font-medium text-body">Compulsory rotating internship</p>
              <p className="mt-3 text-[17px] leading-relaxed">Follows the course. Foreign students complete it in their home country.</p>
              <p className="mt-4 rounded-[14px] bg-lime px-4 py-3 text-sm font-medium">Indian students: 1 year, as required by the NMC</p>
            </div>
            <div className="rounded-[24px] bg-ink p-7 text-white">
              <Globe2 className="size-6 text-lime" strokeWidth={1.5} />
              <p className="mt-6 text-lg font-medium">Registration</p>
              <p className="mt-2 text-[17px] text-white/75">Graduates then register with their home country's medical regulator.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Downloads */}
      <Section>
        <SectionLabel>Downloads</SectionLabel>
        <MixedHeading text="Programme *documents*" className="mt-3" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {DOWNLOADS.map((d) => (
            <li key={d}>
              <a href="#" className="group flex min-h-20 items-center gap-4 rounded-[20px] border border-line bg-white p-5 transition-colors duration-150 hover:bg-surface">
                <span className="flex size-11 items-center justify-center rounded-xl bg-surface group-hover:bg-white"><FileText className="size-5" strokeWidth={1.75} /></span>
                <span className="flex-1">
                  <span className="block text-[17px] font-medium">{d}</span>
                  <span className="text-[15px] text-body">[PDF link]</span>
                </span>
                <Download className="size-4 text-body" />
              </a>
            </li>
          ))}
        </ul>
        <Button variant="dark" className="mt-10" onClick={() => onNavigate?.('faculty')}>Meet the faculty</Button>
      </Section>
    </SitePage>
  )
}

export const args = {}
export const argTypes = {}

const PHASES = [
  { name: 'Preclinical', tag: 'I MBBS', sem: 2, subjects: ['Anatomy', 'Physiology', 'Biochemistry'] },
  { name: 'Paraclinical', tag: 'II MBBS', sem: 3, subjects: ['Pharmacology', 'Microbiology', 'Pathology', 'Forensic Medicine'] },
  {
    name: 'Clinical', tag: 'III MBBS', sem: 5,
    subjects: ['Ophthalmology', 'Otorhinolaryngology', 'Community Medicine', 'Pediatrics', 'Orthopedics', 'General Medicine', 'General Surgery', 'Obstetrics & Gynaecology'],
  },
]

const DOWNLOADS = ['Clinical Training Goals', 'Module Outline', 'Student Handbook']
