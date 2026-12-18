'use client'
/** Academics: built only from amcrc.org/curriculum.html and amcrc.org/faculty.html. */
import { openEligibility } from '../../shared/amc/EligibilityForm'
import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, BookOpen, CalendarDays, FileText, Globe2, GraduationCap, Stethoscope } from 'lucide-react'

import { Container, CountUp, EASE, Photo } from '../../shared/amc/ui'
import { IMG, type Route } from '../../shared/amc/site'
import {
  BLUE_EM, SERIF, BarMeter, BlueCard, CenterHead, Figure, Widget, ChapterBar, DarkBackdrop, Eyebrow, Heading, HeroButton, InnerPage, Kicker, NextSteps, PageHero, Rise, goRoute, scrollToChapter,
} from '../_ui/editorial'

const CHAPTERS = [
  { id: 'aca-programme', n: '01', label: 'The programme' },
  { id: 'aca-phases', n: '02', label: 'Phases & subjects' },
  { id: 'aca-internship', n: '03', label: 'Internship' },
  { id: 'aca-documents', n: '04', label: 'Documents' },
  { id: 'aca-faculty', n: '05', label: 'Faculty' },
]

const PHASES = [
  {
    n: 'I', name: 'Pre-clinical', exam: 'I MBBS', sems: 2, range: 'Semesters 1–2',
    subjects: ['Anatomy', 'Physiology', 'Biochemistry'],
    pass: 'Pass every subject, practical and theory, before moving on to the para-clinical semesters.',
    img: IMG.campus(14), alt: 'Students in the anatomy laboratory',
  },
  {
    n: 'II', name: 'Para-clinical', exam: 'II MBBS', sems: 3, range: 'Semesters 3–5',
    subjects: ['Pharmacology', 'Microbiology', 'Pathology', 'Forensic Medicine'],
    pass: 'Pass every para-clinical subject, practical and theory, before sitting the third professional examination.',
    img: IMG.campus(13), alt: 'A para-clinical laboratory at AMC',
  },
  {
    n: 'III', name: 'Clinical', exam: 'III MBBS', sems: 5, range: 'Semesters 6–10',
    subjects: ['General Medicine', 'General Surgery', 'Obstetrics & Gynaecology', 'Pediatrics', 'Orthopedics', 'Ophthalmology', 'Otorhinolaryngology', 'Community Medicine'],
    pass: 'Pass every clinical subject, practical and theory, to complete the course and be awarded the degree.',
    img: IMG.activity(14), alt: 'Students in white coats on clinical rounds',
  },
]

const DOCUMENTS = [
  { title: 'Programme aims', href: 'https://amcrc.org/assets/images/programme_aims.pdf' },
  { title: 'Clinical training goals', href: 'https://amcrc.org/assets/images/clinical_goals.pdf' },
  { title: 'Module outline', href: 'https://amcrc.org/assets/images/module_outline.pdf' },
  { title: 'Student QA handbook', href: 'https://amcrc.org/assets/images/AMC_Student_QA_Handbook_29.6.2021.pdf' },
]

const NEXT = [
  { label: 'Admissions', text: 'Eligibility, the four-step process and fees.', href: '/admissions' },
  { label: 'Clinical training', text: 'The 5 associated hospitals on the map.', href: '/#hospitals' },
  { label: 'About AMC', text: 'Mission, accreditation and the campus.', href: '/about' },
]

export default function AcademicsApp() {
  return (
    <InnerPage route="academics">
      <PageHero
        crumb="Academics"
        image={IMG.campus(17)}
        line1="Five years, three phases,"
        line2={<em>one profession.</em>}
        facts={[
          ['Duration', '5 years: 10 semesters of 6 months each'],
          ['Syllabus', 'Broadly based on HEC guidelines'],
          ['Then', 'A compulsory rotating internship'],
        ]}
        actions={<>
          <HeroButton onClick={openEligibility}>Check Eligibility</HeroButton>
          <HeroButton ghost onClick={() => scrollToChapter('aca-documents')}>Read the documents</HeroButton>
        </>}
        next={{ label: 'See the programme', id: 'aca-programme' }}
      />
      <ChapterBar chapters={CHAPTERS} />
      <Programme />
      <Phases />
      <Internship />
      <Documents />
      <Faculty />
      <NextSteps items={NEXT} />
    </InnerPage>
  )
}

/* ---------------------------------------------------------------- at a glance */

/* ---------------------------------------------------------------- 01 programme */

const WHEN = ['Year 1', 'Year 2 to mid Year 3', 'Mid Year 3 to Year 5']

function Programme() {
  return (
    <section id="aca-programme" aria-labelledby="prog-title" className="scroll-mt-36 pb-16 pt-16 lg:pb-16 lg:pt-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          <Rise><Eyebrow n="01">The programme</Eyebrow></Rise>
          <Rise>
            <h2 id="prog-title" className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-ink text-pretty sm:text-[26px] lg:text-[30px]">
              The MBBS runs over five years in three phases.
            </h2>
            <p className="mt-4 max-w-[680px] text-[18px] font-medium leading-relaxed text-ink sm:text-[19px]">
              The syllabus is broadly based on HEC guidelines and aims at competence for qualifying tests in India, the USA, the UK, South Africa and elsewhere.
            </p>
          </Rise>
        </div>

        {/* Four steps, in order. No proportional timeline. */}
        <Rise className="mt-16 lg:mt-14">
          <div className="relative overflow-hidden rounded-[36px] bg-[#0B1238] p-7 text-white sm:p-10 lg:p-14">
            <DarkBackdrop />
            <div className="relative">
              <Kicker light>The journey</Kicker>
              <p className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">Ten semesters, <span className="text-[#8FD3FF]">then the internship.</span></p>
              <p className="mt-3 max-w-[560px] text-[16px] font-medium leading-relaxed text-white/80">
                Each year is two semesters of six months. Each phase ends with a university exam.
              </p>

              <ol className="mt-10 divide-y divide-white/10 border-t border-white/10">
                {PHASES.map((ph, i) => (
                  <li key={ph.n} className="grid gap-4 py-6 sm:grid-cols-[15rem_1fr] sm:items-start sm:gap-10 sm:py-7">
                    <div>
                      <p className="text-[18px] font-semibold tracking-[-0.01em] text-white">{ph.n}. {ph.name}</p>
                      <p className="mt-1.5 text-[15px] font-medium text-[#8FD3FF]">{WHEN[i]}</p>
                      <p className="mt-0.5 text-[15px] font-medium text-white/75">{ph.range}</p>
                    </div>
                    <div>
                      <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6">
                        {ph.subjects.map((s) => (
                          <li key={s} className="text-[16px] font-medium text-white">{s}</li>
                        ))}
                      </ul>
                      <p className="mt-3 text-[15px] font-medium text-white/75">Ends with the {ph.exam} exam</p>
                    </div>
                  </li>
                ))}
                <li className="grid gap-4 py-6 sm:grid-cols-[15rem_1fr] sm:items-start sm:gap-10 sm:py-7">
                  <div>
                    <p className="text-[18px] font-semibold tracking-[-0.01em] text-[#E9B949]">Internship</p>
                    <p className="mt-1.5 text-[15px] font-medium text-[#E9B949]/90">After Year 5</p>
                  </div>
                  <p className="text-[16px] font-medium leading-relaxed text-white">Compulsory, rotating through the clinical departments.</p>
                </li>
              </ol>
            </div>
          </div>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 02 phases */

function Phases() {
  const [active, setActive] = useState(0)
  const reduce = !!useReducedMotion()
  const p = PHASES[active]

  return (
    <section id="aca-phases" aria-labelledby="phases-title" className="scroll-mt-36 py-14 lg:py-20">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Rise>
            <Eyebrow n="02">Phases &amp; subjects</Eyebrow>
            <Heading id="phases-title" className="mt-6 max-w-[700px]">What your child <em className={BLUE_EM}>will study, and when.</em></Heading>
          </Rise>
          {/* Phase switcher */}
          <div role="tablist" aria-label="Phases" className="flex w-full rounded-full bg-white p-1.5 ring-1 ring-line sm:w-fit">
            {PHASES.map((ph, i) => (
              <button
                key={ph.n}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors sm:flex-none sm:px-5 ${i === active ? 'bg-[#1C74EC] text-white' : 'text-body hover:text-ink'}`}
              >
                <span className={i === active ? 'text-white/70' : 'text-[#1C74EC]'}>{ph.n}</span>{ph.name}
              </button>
            ))}
          </div>
        </div>

        <Rise className="mt-8 lg:mt-10">
          <div role="tabpanel" aria-label={p.name} className="grid overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.04] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[440px]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={active} initial={reduce ? false : { opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="absolute inset-0">
                  <Photo src={p.img} alt={p.alt} className="size-full" />
                </motion.div>
              </AnimatePresence>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] text-white ring-1 ring-white/25 backdrop-blur-md">Phase {p.n} · {p.range}</p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }} className="flex flex-col p-6 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-[26px] font-medium leading-none tracking-[-0.035em] text-ink sm:text-[32px]">{p.name}</h3>
                  <p className="text-sm text-body">{p.sems} semesters · ends with the <span className="font-medium text-ink">{p.exam}</span> exam</p>
                </div>
                <ol className="mt-7 grid gap-x-8 border-t border-line sm:grid-cols-2">
                  {p.subjects.map((s, k) => (
                    <li key={s} className="flex items-baseline gap-4 border-b border-line py-3">
                      <span className="w-6 text-sm text-[#1C74EC]">{String(k + 1).padStart(2, '0')}</span>
                      <span className="text-[17px] text-ink">{s}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-auto pt-7">
                  <p className="rounded-2xl bg-alt p-5 text-[15px] leading-relaxed text-ink"><span className="font-medium">To progress: </span><span className="text-body">{p.pass}</span></p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 03 internship */

function Internship() {
  return (
    <section id="aca-internship" aria-labelledby="intern-title" className="relative scroll-mt-36 overflow-hidden mx-2 rounded-[28px] bg-[#0B1238] sm:mx-4 sm:rounded-[40px] py-14 text-white lg:py-14">
      <DarkBackdrop />
      <Container className="relative">
        <Rise>
          <Eyebrow n="03" light>After the five years</Eyebrow>
          <Heading id="intern-title" light className="mt-8 max-w-[900px]">Internship, <em className="text-white/40">then registration.</em></Heading>
        </Rise>
        <div className="mt-14 grid border-t border-white/15 lg:mt-20 lg:grid-cols-3">
          {[
            { icon: Stethoscope, title: 'Compulsory rotating internship', text: 'A rotating internship follows the five-year course.' },
            { icon: Globe2, title: 'At home, for foreign students', text: 'Foreign students do their internship in their country of origin, on their own.' },
            { icon: GraduationCap, title: 'Register where you live', text: 'After internship, graduates may register in their country of domicile, subject to that country’s regulatory body.' },
          ].map((c, i) => (
            <Rise key={c.title} delay={i * 0.08} className={`pt-8 lg:px-10 ${i === 0 ? 'lg:pl-0' : 'border-t border-white/15 lg:border-l lg:border-t-0'} pb-8 lg:pb-0`}>
              <c.icon className="size-7 text-[#8FD3FF]" strokeWidth={1.5} />
              <h3 className="mt-8 text-2xl font-medium tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-white/70">{c.text}</p>
            </Rise>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 04 documents */

function Documents() {
  return (
    <section id="aca-documents" aria-labelledby="docs-title" className="scroll-mt-36 py-14 lg:py-14">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Rise>
            <Eyebrow n="04">Documents</Eyebrow>
            <Heading id="docs-title" className="mt-8">Read the <em className={BLUE_EM}>full detail.</em></Heading>
            <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-body">The college’s own programme documents, as PDFs.</p>
          </Rise>
          <Rise delay={0.08}>
            <ul className="border-t border-ink/15">
              {DOCUMENTS.map((d, i) => (
                <li key={d.title}>
                  <a href={d.href} target="_blank" rel="noreferrer" className="group flex items-center gap-5 border-b border-ink/10 py-6">
                    <span className="text-2xl text-[#1C74EC]">0{i + 1}</span>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-ink ring-1 ring-black/[0.04] transition-colors group-hover:bg-ink group-hover:text-white"><FileText className="size-5" strokeWidth={1.6} /></span>
                    <span className="flex-1">
                      <span className="block text-lg font-semibold text-ink">{d.title}</span>
                      <span className="text-sm text-body">PDF · amcrc.org</span>
                    </span>
                    <ArrowUpRight className="size-5 text-body transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1C74EC]" />
                  </a>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 05 faculty */

function Faculty() {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  return (
    <section ref={ref} id="aca-faculty" aria-labelledby="fac-title" className="relative flex min-h-[600px] scroll-mt-36 items-end overflow-hidden mx-2 rounded-[28px] bg-[#0B1238] sm:mx-4 sm:rounded-[40px] text-white lg:min-h-[620px]">
      <motion.div aria-hidden style={{ y }} className="absolute inset-[-10%_0]">
        <Photo src="https://amcrc.org/assets/images/faculty.jpg" alt="" className="size-full object-[center_35%]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238] via-[#0B1238]/75 to-[#0B1238]/20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0B1238]/80 via-transparent to-transparent" />

      <Container className="relative pb-12 pt-32 lg:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
          <Rise>
            <Eyebrow n="05" light>Faculty</Eyebrow>
            <Heading id="fac-title" light className="mt-8">Taught by <em className="text-white/40">qualified faculty.</em></Heading>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/75">
              The college has a sufficient number of qualified faculty and meets the HEC norms for staff-to-student ratio.
            </p>
            <p className="mt-10 flex items-center gap-2 text-sm text-white/50"><span className="h-px w-6 bg-white/30" />AMC faculty</p>
          </Rise>

          <Rise delay={0.12}>
            <article className="rounded-[32px] bg-white/[0.08] p-8 ring-1 ring-white/20 backdrop-blur-2xl sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <Kicker light>The Dean</Kicker>
                <span className="flex size-14 items-center justify-center rounded-full bg-white/10 text-xl text-[#8FD3FF] ring-1 ring-white/20">SKR</span>
              </div>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[32px]">Dr. Sivaprakasam Kuppu Rao</h3>
              <p className="mt-2 text-lg text-[#8FD3FF]">Professor of General Surgery</p>
              <div className="mt-8 grid grid-cols-2 border-t border-white/15 pt-6">
                <div>
                  <p className="text-[56px] font-medium leading-none tracking-[-0.04em]"><CountUp to={30} /><span className="text-[#8FD3FF]">+</span></p>
                  <p className="mt-2 text-sm text-white/65">years of teaching</p>
                </div>
                <div className="border-l border-white/15 pl-6">
                  <p className="text-[56px] font-medium leading-none tracking-[-0.04em]"><CountUp to={15} /></p>
                  <p className="mt-2 text-sm text-white/65">years in administration</p>
                </div>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70">At government and private medical colleges, internationally.</p>
            </article>
          </Rise>
        </div>
        <p className="mt-10 text-sm text-white/45">[Department heads and faculty profiles to be supplied by AMC]</p>
      </Container>
    </section>
  )
}
