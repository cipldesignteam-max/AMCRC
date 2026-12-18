'use client'
/**
 * About us — an editorial "prospectus" built only from amcrc.org's Mission & Vision,
 * Why AMC, Administration, Approvals & Accreditations and Campus pages.
 * Anything the college has not published is shown as a [placeholder].
 */
import { openEligibility } from '../../shared/amc/EligibilityForm'
import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, BookOpen, Building, Check, ClipboardCheck, Compass, HeartPulse, Landmark, Layers,
  MapPin, Microscope, MonitorPlay, Palmtree, ShieldCheck, Stethoscope, GraduationCap, Utensils, Wifi,
} from 'lucide-react'

import { CREST } from '../../shared/amc/SiteShell'
import { AccreditorLogo, Gallery, campusSet } from '../../shared/amc/blocks'
import { Container, CountUp, EASE, Photo } from '../../shared/amc/ui'
import { HOSPITALS, IMG, type Route } from '../../shared/amc/site'
import {
  BLUE_EM, BarMeter, BlueCard, CenterHead, ChapterBar, DarkBackdrop, Eyebrow, Figure, Heading, HeroButton, InnerPage, MUTE, NextSteps, PageHero, Rise, SERIF, SplitHead, Widget, goRoute, scrollToChapter,
} from '../_ui/editorial'

/* ---------------------------------------------------------------- content */

const CHAPTERS = [
  { id: 'about-mission', n: '01', label: 'Mission & Vision' },
  { id: 'about-why', n: '02', label: 'Why AMC' },
  { id: 'about-leadership', n: '03', label: 'Administration' },
  { id: 'about-accreditation', n: '04', label: 'Accreditation' },
  { id: 'about-campus', n: '05', label: 'Campus' },
]

const FIGURES: { value: React.ReactNode; label: string }[] = [
  { value: '2012', label: 'Authorised by the Tertiary Education Commission' },
  { value: <CountUp to={5} />, label: 'Associated hospitals for clinical training' },
  { value: <CountUp to={7500} suffix="+" />, label: 'Medical books in the library' },
  { value: '1:1', label: 'An individual microscope for every student' },
]

const MISSION = [
  { n: 'I', title: 'Masters of clinical thinking', text: 'Physicians knowledgeable in modern medical sciences and masters of critical thinking in clinical decision-making.' },
  { n: 'II', title: 'Dedicated to the profession', text: 'Physicians dedicated to the ethical and social principles of the profession, with a lifetime commitment to continued learning.' },
]

const LEADERS = [
  { name: 'Dr. Sivaprakasam Kuppu Rao', role: 'Dean · Professor of General Surgery' },
  { name: '[Name]', role: 'Administration · [Designation]' },
  { name: '[Name]', role: 'Administration · [Designation]' },
  { name: '[Name]', role: 'Administration · [Designation]' },
]

const ADMIN = [
  { icon: Stethoscope, title: 'Led by doctors', text: 'AMC is run by well qualified and experienced doctors, with an expert team of professionals managing its affairs.' },
  { icon: Layers, title: 'One coordinated faculty', text: 'The administration integrates and co-ordinates the activities of the faculty across departments.' },
  { icon: GraduationCap, title: 'Development for all', text: 'It runs development activities for students and faculty alike.' },
  { icon: ShieldCheck, title: 'Quality control', text: 'A quality control system is in place across the college.' },
]

const BODIES: { id: string; name: string; role: string; href?: string }[] = [
  { id: 'UTM', name: 'University of Technology, Mauritius', role: 'Awarding university of the MBBS degree' },
  { id: 'WHO', name: 'World Health Organization', role: 'World Directory of Medical Schools', href: 'https://www.wdoms.org' },
  { id: 'MCI', name: 'MCI / NMC', role: 'Recognition listing', href: 'https://www.mciindia.org' },
  { id: 'ECFMG', name: 'ECFMG', role: 'Recognition listing', href: 'https://www.ecfmg.org' },
  { id: 'SAQA', name: 'South African Qualifications Authority', role: 'Recognition listing', href: 'https://www.saqa.org.za' },
  { id: 'GAME', name: 'GAME', role: 'Recognition listing', href: 'https://www.game-cme.org' },
]

const EXAMS = [
  { short: 'USMLE', full: 'United States Medical Licensing Examination' },
  { short: 'LMCC', full: 'Licentiate of the Medical Council of Canada' },
  { short: 'MRCP', full: 'Membership of the Royal Colleges of Physicians, UK' },
]

const FACILITIES = [
  { icon: Microscope, title: 'Modern laboratories', text: 'Pathology, Microbiology, Pharmacology and Forensic Medicine, with an individual microscope for each student.' },
  { icon: HeartPulse, title: 'Clinical skills & simulation labs', text: 'Procedures practised before the wards.' },
  { icon: MonitorPlay, title: 'Smart-board classrooms', text: 'Interactive multimedia in classrooms and labs.' },
  { icon: Wifi, title: 'Wi-Fi & Blackboard Learn™', text: 'Across the academic grounds.' },
  { icon: Building, title: 'Administrative block', text: 'The Dean’s office and allied departments.' },
  { icon: Utensils, title: 'Mess', text: 'Meals on campus.' },
  { icon: Palmtree, title: 'Green campus', text: 'Car parking and seating for students.' },
  { icon: Compass, title: 'Counselling', text: 'Academic, general and career guidance.' },
]

const COUNTRIES = [
  'India', 'Sri Lanka', 'Maldives', 'Bangladesh', 'Bhutan', 'Singapore', 'the Middle East', 'Kenya',
  'Australia', 'New Zealand', 'the United States', 'Canada', 'the United Kingdom', 'South Africa', 'SADC countries',
]

const GALLERY = {
  College: campusSet([1, 5, 9, 25, 27], 'College'),
  Laboratory: campusSet([2, 8, 13, 14, 16, 17, 19, 21], 'Laboratory'),
  Classroom: campusSet([4, 7, 10, 11, 12, 15, 20], 'Classroom'),
  Auditorium: campusSet([22, 23], 'Auditorium'),
}
type GalleryTab = keyof typeof GALLERY

const NEXT = [
  { label: 'The curriculum', text: '10 semesters in 3 phases, then a 1-year internship.', href: '/#curriculum' },
  { label: 'Admissions', text: 'Four steps, from eligibility to enrolment.', href: '/#admissions' },
  { label: 'Fees & costs', text: 'What a family should plan for.', href: '/#fees' },
]

/* ---------------------------------------------------------------- page */

export default function AboutApp() {
  return (
    <InnerPage route="about">
      <PageHero
        crumb="About us"
        image={IMG.campus(12)}
        line1="Where future doctors"
        line2={<>learn to <em>think and care.</em></>}
        facts={[
          ['Established', 'Authorised by the TEC, Government of Mauritius, 8 February 2012'],
          ['Degree', 'MBBS awarded by the University of Technology, Mauritius'],
          ['Campus', 'Montagne Blanche, with clinical training at Flacq'],
        ]}
        actions={<>
          <HeroButton onClick={openEligibility}>Check Eligibility</HeroButton>
          <HeroButton ghost onClick={() => scrollToChapter('about-campus')}>Tour the campus</HeroButton>
        </>}
        next={{ label: 'Read our story', id: 'about-intro' }}
      />
      <ChapterBar chapters={CHAPTERS} />
      <Introduction />
      <MissionVision />
      <WhyAMC />
      <Administration />
      <Accreditation />
      <Campus />
      <NextSteps items={NEXT} />
    </InnerPage>
  )
}

/* ---------------------------------------------------------------- introduction */

function Introduction() {
  const card = 'relative flex min-h-[210px] flex-col overflow-hidden rounded-[24px] p-6 sm:min-h-[300px] sm:p-7'
  const stat = 'text-[52px] font-medium leading-none tracking-[-0.05em] sm:text-[60px]'
  return (
    <section id="about-intro" aria-labelledby="intro-title" className="pb-14 pt-16 lg:pb-20 lg:pt-24">
      <Container>
        <SplitHead label="Who we are" id="intro-title" sub="Students train in small classes, then on the wards of five associated hospitals across Mauritius.">
          A medical school in Mauritius, <span className={MUTE}>authorised since 2012.</span>
        </SplitHead>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          <Rise className={`${card} bg-[#E9ECF2] text-ink`}>
            <p className="text-[13px] font-medium text-body">Authorised by the TEC</p>
            <p className={`mt-auto ${stat}`}>2012</p>
            <p className="mt-4 text-[15px] leading-relaxed text-body">MBBS degree awarded by the University of Technology, Mauritius.</p>
          </Rise>
          <Rise delay={0.06} className={`${card} bg-[#BFE3FF] text-ink`}>
            <p className="text-[13px] font-medium text-ink/60">Clinical training</p>
            <p className={`mt-auto ${stat}`}>{HOSPITALS.length}<span className="ml-1.5 text-lg tracking-normal text-ink/60">hospitals</span></p>
            <a href="/#hospitals" className="mt-4 inline-flex items-center gap-1 text-[15px] text-ink/75 hover:text-ink">Led by SAJ Flacq Hospital · see the map <ArrowUpRight className="size-4" /></a>
          </Rise>
          <Rise delay={0.12} className={`${card} bg-[#0B1238] text-white`}>
            <Photo src={IMG.campus(15)} alt="" className="absolute inset-0 size-full opacity-60" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238] via-[#0B1238]/50 to-[#0B1238]/10" />
            <p className="relative text-[13px] font-semibold text-white/75">Library</p>
            <p className={`relative mt-auto ${stat}`}><CountUp to={7500} suffix="+" /></p>
            <p className="relative mt-4 text-[15px] text-white/75">Medical books, a reading hall and an e-library.</p>
          </Rise>
          <Rise delay={0.18} className={`${card} bg-white text-ink ring-1 ring-black/[0.05]`}>
            <p className="text-[13px] font-medium text-body">Laboratories</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {['Pathology', 'Microbiology', 'Pharmacology', 'Forensic Medicine'].map((l) => (
                <span key={l} className="rounded-full bg-alt px-3 py-1.5 text-[12px] text-ink ring-1 ring-line">{l}</span>
              ))}
            </div>
            <p className={`mt-auto pt-6 ${stat}`}>1:1</p>
            <p className="mt-4 text-[15px] text-body">An individual microscope for every student.</p>
          </Rise>
        </div>

        {/* Listed by */}
        <Rise className="mt-12 flex flex-col gap-6 border-t border-line pt-8 lg:mt-14 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-[12px] font-medium uppercase tracking-[0.2em] text-body">Authorised, awarded and listed by</p>
          <ul className="grid flex-1 grid-cols-4 items-center gap-6 sm:grid-cols-7">
            {['TEC', ...BODIES.map((b) => b.id)].map((id) => (
              <li key={id} className="flex h-10 items-center justify-center opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
                <AccreditorLogo id={id} className="h-8" />
              </li>
            ))}
          </ul>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 01 mission & vision */

function MissionVision() {
  return (
    <section id="about-mission" aria-labelledby="mission-title" className="relative overflow-hidden mx-2 rounded-[28px] bg-[#0B1238] sm:mx-4 sm:rounded-[40px] py-14 text-white lg:py-14">
      <DarkBackdrop />
      <Container className="relative">
        <Rise><Eyebrow n="01" light>Mission &amp; Vision</Eyebrow></Rise>
        <Rise delay={0.08}>
          <p className="mt-10 text-[56px] leading-none text-[#8FD3FF]/50 lg:text-[72px]" aria-hidden>“</p>
          <blockquote id="mission-title" className={`-mt-4 max-w-[1050px] text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-balance sm:text-[40px] lg:-mt-8 lg:text-[52px] ${SERIF}`}>
            To achieve global standards in <em className="text-[#8FD3FF]">human development</em> and excellence in <em className="text-[#8FD3FF]">education and healthcare.</em>
          </blockquote>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Our vision</p>
        </Rise>

        <div className="mt-16 grid border-t border-white/15 lg:mt-14 lg:grid-cols-[260px_1fr_1fr]">
          <Rise className="pt-8 lg:pr-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Our mission</p>
            <p className="mt-3 text-[17px] leading-relaxed text-white/75">To graduate physicians with two commitments at their core.</p>
          </Rise>
          {MISSION.map((m, i) => (
            <Rise key={m.n} delay={0.1 + i * 0.1} className="border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:px-10">
              <span className="text-4xl font-medium leading-none text-[#8FD3FF]">{m.n}</span>
              <h3 className="mt-8 text-2xl font-medium tracking-[-0.01em]">{m.title}</h3>
              <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-white/70">{m.text}</p>
            </Rise>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 02 why AMC */

function WhyAMC() {
  const reduce = !!useReducedMotion()
  return (
    <section id="about-why" aria-labelledby="why-title" className="relative overflow-hidden py-14 lg:py-14">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[520px] rounded-full bg-[#27B6F7]/10 blur-[120px]" />
      <Container className="relative">
        {/* Statement */}
        <Rise>
          <Eyebrow n="02">Why AMC</Eyebrow>
          <h2 id="why-title" className="mt-6 max-w-[1000px] text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-ink text-balance sm:text-[40px] lg:text-[48px] [&_em]:not-italic">
            Clinical decision-making is a doctor’s most critical skill.{' '}
            <span className="text-ink/35">At AMC it is built <em className={BLUE_EM}>from the start</em>, through mentorship, training programmes and real hospitals.</span>
          </h2>
        </Rise>

        {/* Bento: one hero reason, two supporting */}
        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:grid-rows-2">
          <Rise className="lg:col-span-7 lg:row-span-2">
            <article className="group relative h-full min-h-[380px] overflow-hidden rounded-[28px] lg:min-h-[460px]">
              <Photo src={IMG.campus(15)} alt="A small class of AMC students in white coats" className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238] via-[#0B1238]/45 to-[#0B1238]/5" />
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-xl sm:left-8 sm:top-8">
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-xs text-ink">01</span> Small classes
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-9">
                <p className="max-w-[460px] text-[26px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[32px] [&_em]:not-italic">
                  Small classes make a <em className="text-[#8FD3FF]">big difference</em>
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Lectures and labs kept small', 'More personal attention'].map((t) => (
                    <span key={t} className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-medium ring-1 ring-white/20 backdrop-blur">
                      <span className="size-1.5 rounded-full bg-[#27B6F7]" />{t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Rise>

          <Rise delay={0.08} className="lg:col-span-5">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-[#0B1238] p-7 text-white sm:p-8">
              <div aria-hidden className="absolute -right-16 -top-20 size-60 rounded-full bg-[#1C74EC]/40 blur-3xl" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="text-4xl font-medium leading-none text-[#8FD3FF]">02</span>
                <div className="flex -space-x-3">
                  {[10, 14, 4].map((n) => (
                    <span key={n} className="size-12 overflow-hidden rounded-full ring-2 ring-[#0B1238]"><Photo src={IMG.campus(n)} alt="" className="size-full" /></span>
                  ))}
                </div>
              </div>
              <h3 className="relative mt-auto pt-8 text-2xl font-medium leading-snug">A good student-to-faculty ratio</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-white/70">Selective admissions keep classes focused, and faculty stay accessible to every student.</p>
            </article>
          </Rise>

          <Rise delay={0.14} className="lg:col-span-5">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] p-7 text-white sm:p-8">
              <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.12]" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="text-4xl font-medium leading-none text-white/90">03</span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25"><ClipboardCheck className="size-6" strokeWidth={1.6} /></span>
              </div>
              <h3 className="relative mt-auto pt-8 text-2xl font-medium leading-snug">Preparation that goes above &amp; beyond</h3>
              <ul className="relative mt-3 space-y-2">
                {['An end-of-term programme on frequently tested concepts', 'Personal supplemental tutoring'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[15px] leading-snug text-white/90">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[#1C74EC]"><Check className="size-3" strokeWidth={3} /></span>{t}
                  </li>
                ))}
              </ul>
            </article>
          </Rise>
        </div>

      </Container>
    </section>
  )
}


/* ---------------------------------------------------------------- 03 administration */

function Administration() {
  return (
    <section id="about-leadership" aria-labelledby="admin-title" className=" py-14 lg:py-14">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Rise className="lg:sticky lg:top-44 lg:self-start">
            <Eyebrow n="03">Administration</Eyebrow>
            <Heading id="admin-title" className="mt-6">Run by doctors, <em className={BLUE_EM}>for future doctors.</em></Heading>
            <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-body">
              The administration brings the faculty together, develops students and staff, and keeps a quality-control system in place
              across the college.
            </p>
          </Rise>
          <ol className="border-t border-line">
            {ADMIN.map((a, i) => (
              <Rise key={a.title} delay={i * 0.06}>
                <li className="group grid grid-cols-[56px_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[72px_1fr_auto] sm:items-start">
                  <span className="text-4xl leading-none text-[#1C74EC] transition-transform duration-300 group-hover:translate-x-1">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-ink sm:text-2xl">{a.title}</h3>
                    <p className="mt-2 max-w-[440px] text-[16px] leading-relaxed text-body">{a.text}</p>
                  </div>
                  <span className="hidden size-12 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white sm:flex">
                    <a.icon className="size-5" strokeWidth={1.6} />
                  </span>
                </li>
              </Rise>
            ))}
          </ol>
        </div>

        {/* Leadership profiles: frames ready for the college's own photos */}
        <div className="mt-12 lg:mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-body">Leadership</p>
            <p className="text-sm text-body">[Other profiles to be supplied by AMC]</p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {LEADERS.map((l, i) => (
              <Rise key={i} delay={i * 0.06}>
                <li>
                  <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[22px] ${i === 0 ? 'bg-[#0B1238]' : 'bg-gradient-to-b from-[#EEF4FD] to-[#DCE8FA]'}`}>
                    {i === 0 ? <span className="text-5xl font-medium text-[#8FD3FF]">SKR</span> : <img src={CREST} alt="" aria-hidden className="size-20 opacity-25 grayscale" />}
                    <span className={`absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-medium backdrop-blur ${i === 0 ? 'bg-white/10 text-white/80' : 'bg-white/80 text-body'}`}>[Photo]</span>
                  </div>
                  <p className="mt-4 font-semibold text-ink">{l.name}</p>
                  <p className="text-sm text-body">{l.role}</p>
                </li>
              </Rise>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 04 accreditation */

function Accreditation() {
  const [picked, setPicked] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const body = BODIES.find((b) => b.id === picked) ?? null
  const swap = {
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? undefined : { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: EASE },
  }
  return (
    <section id="about-accreditation" aria-labelledby="acc-title" className="scroll-mt-36 py-16 lg:py-20">
      <Container>
        <Rise>
          <Eyebrow n="04">Approvals &amp; Accreditations</Eyebrow>
          <Heading id="acc-title" className="mt-6 max-w-[960px] !tracking-[-0.03em]">Authorised, awarded <em className={BLUE_EM}>and recognised.</em></Heading>
        </Rise>

        <div className="mt-12 grid items-start gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-14">
          {/* Follows the listing under the pointer */}
          <Rise>
            <div className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-[#0B1238] p-7 text-white sm:p-9" aria-live="polite">
              <DarkBackdrop />
              <AnimatePresence mode="wait">
                {body ? (
                  <motion.div key={body.id} {...swap} className="relative flex min-h-[280px] flex-col">
                    <span className="flex h-20 w-fit items-center rounded-2xl bg-white px-5"><AccreditorLogo id={body.id} className="h-12" /></span>
                    <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#8FD3FF]">{body.href ? 'Listed by' : 'Awarded by'}</p>
                    <p className="mt-3 max-w-[16ch] text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[40px]">{body.name}</p>
                    <p className="mt-4 max-w-[36ch] text-[16px] leading-relaxed text-white/75">{body.role}</p>
                    {body.href && (
                      <a href={body.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-medium text-[#8FD3FF] hover:underline">
                        Open the listing <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </motion.div>
                ) : (
                  <motion.div key="seal" {...swap} className="relative">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 items-center rounded-2xl bg-white px-4"><AccreditorLogo id="TEC" className="h-10" /></span>
                      <p className="text-[15px] leading-snug text-white/75">Tertiary Education Commission<br />Government of Mauritius</p>
                    </div>
                    <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#8FD3FF]">Effective</p>
                    <p className="mt-2 flex items-end gap-4 font-medium tracking-[-0.045em]">
                      <span className="text-[84px] leading-[0.8] sm:text-[104px]">08</span>
                      <span className="mb-2 text-[26px] leading-[1.05] sm:text-[32px]">February<br /><span className="tracking-normal text-[#8FD3FF]">2012</span></span>
                    </p>
                    <p className="mt-7 max-w-[36ch] border-t border-white/15 pt-5 text-[15px] leading-relaxed text-white/75">
                      Anna Medical College was authorised to run the MBBS programme, awarded by the University of Technology, Mauritius.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Rise>

          {/* Register of bodies */}
          <Rise delay={0.08}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-body">Awarded &amp; listed by</p>
            <ul
              className="mt-5 border-t border-ink/15"
              onMouseLeave={(e) => { if (!e.currentTarget.contains(document.activeElement)) setPicked(null) }}
            >
              {BODIES.map((b) => {
                const on = picked === b.id
                const row = (
                  <>
                    <span className={`flex h-16 w-28 shrink-0 items-center justify-center rounded-2xl px-3 ring-1 transition-colors duration-200 sm:w-32 ${on ? 'bg-[#E8F3FF] ring-[#9CCBF7]' : 'bg-white ring-line'}`}><AccreditorLogo id={b.id} className="h-10" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold leading-snug text-ink">{b.name}</span>
                      <span className="mt-1 block text-sm leading-snug text-body">{b.role}</span>
                    </span>
                    <ArrowUpRight aria-hidden className={`size-5 shrink-0 transition-all duration-200 ${on ? '-translate-y-0.5 translate-x-0.5 text-[#1C74EC]' : 'text-body/40 group-hover:text-body'}`} />
                  </>
                )
                const cls = `group flex w-full items-center gap-5 border-b border-ink/10 py-3.5 text-left transition-colors duration-200 sm:py-4 ${on ? 'bg-[#F4F8FF]' : 'hover:bg-white'}`
                return (
                  <li key={b.id}>
                    {b.href ? (
                      <a href={b.href} target="_blank" rel="noreferrer" className={cls} onMouseEnter={() => setPicked(b.id)} onFocus={() => setPicked(b.id)}>{row}</a>
                    ) : (
                      <button type="button" className={cls} onMouseEnter={() => setPicked(b.id)} onFocus={() => setPicked(b.id)} onClick={() => setPicked(b.id)}>{row}</button>
                    )}
                  </li>
                )
              })}
            </ul>
          </Rise>
        </div>

        {/* Licensing exams */}
        <Rise className="mt-16 lg:mt-20">
          <div className="grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <p className={`text-[24px] font-medium leading-snug tracking-[-0.015em] text-ink sm:text-[28px] ${SERIF}`}>
              These listings let graduates sit <em className={BLUE_EM}>licensing exams abroad.</em>
            </p>
            <ul className="grid gap-6 sm:grid-cols-3">
              {EXAMS.map((e) => (
                <li key={e.short}>
                  <p className="text-[40px] font-medium leading-none tracking-[-0.03em] text-ink">{e.short}</p>
                  <p className="mt-3 text-sm leading-snug text-body">{e.full}</p>
                </li>
              ))}
            </ul>
          </div>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 05 campus */

function Campus() {
  const [tab, setTab] = useState<GalleryTab>('College')
  return (
    <section id="about-campus" aria-labelledby="campus-title" className=" py-14 lg:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Rise>
            <Eyebrow n="05">The Campus</Eyebrow>
            <Heading id="campus-title" className="mt-8">Two sites, <em className={BLUE_EM}>one journey.</em></Heading>
          </Rise>
          <Rise delay={0.06}>
            <p className="text-[17px] leading-relaxed text-body lg:text-lg">
              Students begin at Montagne Blanche for pre-clinical and para-clinical years, then train on the wards at Flacq.
            </p>
          </Rise>
        </div>

        {/* Diptych */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
          {[
            { n: 'I', place: 'Montagne Blanche', line: 'Sans Souci Road · Pre-clinical and para-clinical departments', img: IMG.campus(5), alt: 'AMC campus building at Montagne Blanche' },
            { n: 'II', place: 'Flacq', line: 'Clinical facilities and the multi-specialty teaching hospital', img: IMG.hospital(1), alt: 'SAJ Flacq Hospital' },
          ].map((s, i) => (
            <Rise key={s.place} delay={i * 0.1}>
              <figure className="group relative overflow-hidden rounded-[26px]">
                <Photo src={s.img} alt={s.alt} className="aspect-[16/10] w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/80 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="text-sm text-[#8FD3FF]">Site {s.n}</span>
                  <span className="mt-1 block text-2xl font-medium tracking-[-0.02em]">{s.place}</span>
                  <span className="mt-1 block text-sm text-white/75">{s.line}</span>
                </figcaption>
              </figure>
            </Rise>
          ))}
        </div>

        {/* Facilities */}
        <Rise className="mt-10 lg:mt-12">
          <ul className="overflow-hidden rounded-[26px] bg-alt ring-1 ring-black/[0.04]">
            {FACILITIES.map((f) => (
              <li key={f.title} className="border-b border-line last:border-b-0">
                <div className="grid gap-2.5 px-5 py-5 sm:grid-cols-[2.75rem_minmax(12rem,0.8fr)_minmax(0,1.2fr)] sm:items-start sm:gap-x-6 sm:px-7 sm:py-6">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-[#1C74EC] ring-1 ring-line">
                    <f.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:pt-2">{f.title}</span>
                  <span className="text-[16px] font-medium leading-relaxed text-body sm:pt-2">{f.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </Rise>

        {/* Cultural hub */}
        <Rise className="mt-10 lg:mt-12">
          <div className="grid gap-4 border-y border-line py-8 lg:grid-cols-[220px_1fr] lg:gap-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-body">A cultural hub</p>
            <p className={`text-[19px] font-semibold leading-[1.55] tracking-[-0.01em] text-ink sm:text-[22px] ${SERIF}`}>
              <span>Classmates from </span>
              {COUNTRIES.map((c, i) => (
                <React.Fragment key={c}>
                  <span>{c}</span>
                  {i < COUNTRIES.length - 2 ? ', ' : i === COUNTRIES.length - 2 ? ' and ' : '. '}
                </React.Fragment>
              ))}
              <em className="text-ink/80">Beaches and hiking trails are easily accessible.</em>
            </p>
          </div>
        </Rise>

        {/* Gallery */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 lg:mt-14">
          <Heading className="!text-[30px] sm:!text-[36px]">Take a <em className={BLUE_EM}>look around.</em></Heading>
          <div role="tablist" aria-label="Campus gallery" className="flex flex-wrap gap-6 border-b border-line">
            {(Object.keys(GALLERY) as GalleryTab[]).map((t) => (
              <button
                key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`-mb-px min-h-11 border-b-2 text-sm font-medium transition-colors duration-150 ${tab === t ? 'border-ink text-ink' : 'border-transparent text-body hover:text-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6" role="tabpanel" aria-label={tab}><Gallery key={tab} images={GALLERY[tab]} strip /></div>
      </Container>
    </section>
  )
}
