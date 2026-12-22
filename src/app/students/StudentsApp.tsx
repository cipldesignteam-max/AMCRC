'use client'
/** Student life: built only from amcrc.org mauritius, housing and activity pages, plus the alumni portal link. */
import React from 'react'
import {
  ArrowRight, ArrowUpRight, Ban, Bus, Clock, Image as ImageIcon, Home, Languages, Leaf, ShieldCheck, Sun, Thermometer, Users, UtensilsCrossed,
} from 'lucide-react'

import { Gallery } from '../../shared/amc/blocks'
import { motion } from 'framer-motion'
import { ALUMNI } from '../../shared/amc/alumni'
import { Container, EASE, Photo, GRAD_LIGHT } from '../../shared/amc/ui'
import { IMG, LINKS } from '../../shared/amc/site'
import {
  BLUE_EM, BarMeter, BlueCard, CenterHead, ChapterBar, DarkBackdrop, Eyebrow, Figure, Heading, HeroButton, InnerPage, Kicker, MUTE, NextSteps, PageHero, Rise, SERIF, SplitHead, Widget, scrollToChapter,
} from '../_ui/editorial'

const CHAPTERS = [
  { id: 'stu-mauritius', n: '01', label: 'Mauritius' },
  { id: 'stu-housing', n: '02', label: 'Hostels' },
  { id: 'stu-rules', n: '03', label: 'House rules' },
  { id: 'stu-activity', n: '04', label: 'Activities' },
  { id: 'stu-alumni', n: '05', label: 'Alumni' },
]

const HOSTEL = [
  { icon: Home, title: 'Fully furnished rooms', text: 'All rooms are triple sharing.' },
  { icon: UtensilsCrossed, title: 'A mess on site', text: 'Continental and Indian food.' },
  { icon: ShieldCheck, title: '24-hour security', text: 'With maintenance around the clock.' },
  { icon: Bus, title: 'Transport to college', text: 'Organised for every hostel student. The hostels are close to campus.' },
]

const RULES = [
  'No smoking or alcohol in rooms or on the premises.',
  'Parents and relatives may not stay in the hostel.',
  'Visitors meet students only in the visitors’ area, with the warden’s permission.',
  'Wardens may inspect rooms. Students are liable for any damage to fittings and furniture.',
  'Electrical appliances for personal use are not allowed.',
  'Students stay out of the hostel during class hours unless the warden gives written permission.',
]

const HOSTEL_PHOTOS = Array.from({ length: 15 }, (_, k) => ({ src: IMG.hostel(k + 1), alt: `AMC hostel ${k + 1}` }))
const ACTIVITY_PHOTOS = [1, 3, 5, ...Array.from({ length: 20 }, (_, k) => k + 9)].map((n) => ({ src: IMG.activity(n), alt: `Student activity ${n}` }))

const NEXT = [
  { label: 'Admissions', text: 'Eligibility, fees and application forms.', href: '/admissions' },
  { label: 'Academics', text: 'Ten semesters, three phases, the internship.', href: '/academics' },
  { label: 'Contact us', text: 'Talk to the admissions team.', href: '/contact' },
]

export default function StudentsApp() {
  return (
    <InnerPage route="students">
      <PageHero
        crumb="Student life"
        image={IMG.beach}
        line1="A safe island,"
        line2={<>a <em className={GRAD_LIGHT}>second home.</em></>}
        facts={[
          ['Mauritius', 'English- and French-speaking, politically stable'],
          ['Hostels', 'Furnished triple rooms, mess and 24-hour security'],
          ['Community', 'Activity groups for networking, social life and service'],
        ]}
        actions={<>
          <HeroButton onClick={() => scrollToChapter('stu-housing')}>See the hostels</HeroButton>
          <HeroButton ghost onClick={() => scrollToChapter('stu-rules')}>Read the house rules</HeroButton>
        </>}
        next={{ label: 'Life in Mauritius', id: 'stu-mauritius' }}
      />
      <ChapterBar chapters={CHAPTERS} />
      <Glance />
      <Mauritius />
      <Housing />
      <Rules />
      <Activity />
      <Alumni />
      <NextSteps items={NEXT} />
    </InnerPage>
  )
}

/* ---------------------------------------------------------------- at a glance */

function Glance() {
  const rows: [string, React.ReactNode, React.ReactNode][] = [
    ['Climate', <>25–33°C <span className="text-ink/35">summer</span> · 17–25°C <span className="text-ink/35">winter</span></>, 'Tropical, with a warm summer and a mild winter.'],
    ['Languages', <>English and French</>, 'Hindi, Tamil and Telugu are also spoken across the island.'],
    ['Back at the hostel', <>7:00 pm <span className="text-ink/35">weekdays</span> · 7:30 pm <span className="text-ink/35">weekends</span></>, 'No one leaves before 6:00 am.'],
    ['Hostels', <>Furnished rooms, a mess, 24-hour security</>, <button type="button" onClick={() => scrollToChapter('stu-housing')} className="inline-flex items-center gap-1 text-[#1C74EC] hover:underline">Required for the first two semesters · see the hostels <ArrowRight className="size-4" /></button>],
  ]
  return (
    <section aria-labelledby="glance-title" className="pb-6 pt-16 lg:pb-10 lg:pt-24">
      <Container>
        <SplitHead label="For parents" id="glance-title">
          Life at AMC, <span className={MUTE}>in four facts.</span>
        </SplitHead>
        <dl className="mt-10 border-t border-ink/15 lg:mt-14 lg:ml-[300px]">
          {rows.map(([k, v, note], i) => (
            <Rise key={k} delay={i * 0.05}>
              <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                <dt className="pt-1.5 text-[13px] font-medium text-body">{k}</dt>
                <dd>
                  <p className="text-[24px] font-medium leading-tight tracking-[-0.025em] text-ink sm:text-[28px]">{v}</p>
                  <p className="mt-1.5 text-[15px] text-body">{note}</p>
                </dd>
              </div>
            </Rise>
          ))}
        </dl>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 01 mauritius */

function Mauritius() {
  return (
    <section id="stu-mauritius" aria-labelledby="mu-title" className="scroll-mt-36 pb-20 pt-16 lg:pb-20 lg:pt-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          <Rise><Eyebrow n="01">Living in Mauritius</Eyebrow></Rise>
          <Rise>
            <p id="mu-title" className="text-[22px] font-medium leading-[1.35] tracking-[-0.015em] text-ink text-pretty sm:text-[26px] lg:text-[30px]">
              An island nation in the Indian Ocean, known for its beaches, reefs and lagoons.{' '}
              <span className="text-ink/40">
                It is described as a safe place to live, politically stable, and home to the highest adult literacy rate in Africa.
              </span>
            </p>
          </Rise>
        </div>

        <div className="mt-16 grid gap-5 lg:mt-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Rise>
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[32px]">
              <Photo src={IMG.beach} alt="A Mauritian beach and lagoon" className="absolute inset-0 size-full" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-6 p-7 text-white sm:p-9">
                {[['Summer', '25–33'], ['Winter', '17–25']].map(([k, v]) => (
                  <div key={k}>
                    <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8FD3FF]">{k === 'Summer' ? <Sun className="size-4" /> : <Thermometer className="size-4" />}{k}</p>
                    <p className="mt-2 text-[44px] font-medium leading-none tracking-[-0.04em] sm:text-[56px]">{v}<span className="text-2xl">°C</span></p>
                  </div>
                ))}
              </div>
            </div>
          </Rise>
          <Rise delay={0.08}>
            <ul className="h-full border-t border-ink/15">
              {[
                { icon: Languages, t: 'Languages', d: 'English and French, with Hindi, Tamil and Telugu also spoken.' },
                { icon: ShieldCheck, t: 'Safe and stable', d: 'Free from many diseases that affect sub-tropical countries.' },
                { icon: UtensilsCrossed, t: 'Food', d: 'A mix of Indian, Chinese, Creole and European cooking.' },
                { icon: Leaf, t: 'Green energy', d: 'Solar, wind and renewable energy are part of daily life.' },
              ].map((r) => (
                <li key={r.t} className="flex gap-5 border-b border-ink/10 py-6">
                  <r.icon className="mt-0.5 size-6 shrink-0 text-[#1C74EC]" strokeWidth={1.5} />
                  <span>
                    <span className="block text-lg font-semibold text-ink">{r.t}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-body">{r.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 02 housing */

function Housing() {
  return (
    <section id="stu-housing" aria-labelledby="house-title" className="scroll-mt-36 py-14 lg:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Rise>
            <Eyebrow n="02">Hostels</Eyebrow>
            <Heading id="house-title" className="mt-8">Close to campus, <em className={BLUE_EM}>looked after.</em></Heading>
          </Rise>
          <Rise delay={0.06}>
            <p className="text-[17px] leading-relaxed text-body">
              Every student lives in an AMC hostel for the first two semesters, unless given exceptional permission. Rooms are allotted on a
              first-deposit, first-served basis.
            </p>
          </Rise>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {HOSTEL.map((h, i) => (
            <Rise key={h.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-[28px] bg-white p-7 ring-1 ring-line">
                <h.icon className="size-7 text-[#1C74EC]" strokeWidth={1.5} />
                <p className="mt-10 text-lg font-semibold text-ink">{h.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-body">{h.text}</p>
              </div>
            </Rise>
          ))}
        </div>

        <Rise className="mt-5">
          <a href="/admissions#adm-fees" className="group flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-[#0B1238] px-7 py-6 text-white">
            <span className="text-[15px] text-white/75">
              <span className="font-semibold text-white">Costs: </span>accommodation MUR 7,000, food MUR 5,000 and transport MUR 4,000 a month (as published for Mauritian students).
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8FD3FF]">See all fees <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
          </a>
        </Rise>

        <div className="mt-16 lg:mt-20">
          <Kicker>Inside the hostels</Kicker>
          <div className="mt-6"><Gallery images={HOSTEL_PHOTOS} strip /></div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 03 rules */

function Rules() {
  return (
    <section id="stu-rules" aria-labelledby="rules-title" className="relative scroll-mt-36 overflow-hidden mx-2 rounded-[28px] bg-[#0B1238] sm:mx-4 sm:rounded-[40px] py-14 text-white lg:py-14">
      <DarkBackdrop />
      <Container className="relative">
        <Rise>
          <Eyebrow n="03" light>House rules</Eyebrow>
          <Heading id="rules-title" light className="mt-8 max-w-[900px]">Rules a parent <em className={GRAD_LIGHT}>can rely on.</em></Heading>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/70">Enforced by the warden and the Dean.</p>
        </Rise>

        {/* The hostel day */}
        <div className="mt-14 grid border-t border-white/15 sm:grid-cols-3 lg:mt-20">
          {[
            { t: '6:00', ap: 'am', k: 'Earliest time out', d: 'No one leaves the hostel before 6 a.m.' },
            { t: '7:00', ap: 'pm', k: 'Back on weekdays', d: 'Later only with the warden’s permission.' },
            { t: '7:30', ap: 'pm', k: 'Back at weekends', d: 'Saturday and Sunday.' },
          ].map((c, i) => (
            <Rise key={c.k} delay={i * 0.08} className={`py-8 sm:px-8 ${i === 0 ? 'sm:pl-0' : 'border-t border-white/15 sm:border-l sm:border-t-0'}`}>
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8FD3FF]"><Clock className="size-4" />{c.k}</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-[56px] font-medium leading-none tracking-[-0.04em] sm:text-[64px]">{c.t}</span>
                <span className="text-2xl text-[#8FD3FF]">{c.ap}</span>
              </p>
              <p className="mt-3 text-[15px] text-white/65">{c.d}</p>
            </Rise>
          ))}
        </div>

        <Rise className="mt-10">
          <ul className="grid gap-x-10 border-t border-white/15 sm:grid-cols-2">
            {RULES.map((r) => (
              <li key={r} className="flex gap-4 border-b border-white/10 py-5 text-[16px] leading-relaxed text-white/85">
                <Ban className="mt-1 size-4 shrink-0 text-[#8FD3FF]" />{r}
              </li>
            ))}
          </ul>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 04 activity */

function Activity() {
  return (
    <section id="stu-activity" aria-labelledby="act-title" className="scroll-mt-36 py-14 lg:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Rise>
            <Eyebrow n="04">Student activities</Eyebrow>
            <Heading id="act-title" className="mt-8">Beyond <em className={BLUE_EM}>the grades.</em></Heading>
          </Rise>
          <Rise delay={0.06}>
            <p className={`text-[17px] leading-relaxed text-body ${SERIF}`}>
              Student activity groups bring together networking, social life and service projects, as studies permit. AMC looks for
              passion, drive and a humanitarian spirit in the students it admits.
            </p>
          </Rise>
        </div>
        <div className="mt-10 lg:mt-12"><Gallery images={ACTIVITY_PHOTOS} strip /></div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 05 alumni */

function Alumni() {
  const initials = (n: string) => n.replace(/^Dr\.\s*/, '').split(/\s+/).map((p) => p[0]).slice(0, 2).join('')
  return (
    <section id="stu-alumni" aria-labelledby="alum-title" className="scroll-mt-36 pb-16 lg:pb-24">
      <Container>
        <Rise>
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B1238] text-white sm:rounded-[40px]">
            <div aria-hidden className="pointer-events-none absolute -left-32 -top-40 size-[520px] rounded-full bg-[#1C74EC]/30 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 size-[420px] rounded-full bg-[#27B6F7]/15 blur-[110px]" />

            <div className="relative grid lg:grid-cols-[0.95fr_1.05fr]">
              {/* Graduation photos */}
              <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px]">
                <Photo src={IMG.campus(11)} alt="AMC graduates with their families on graduation day" className="absolute inset-0 size-full" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238] via-[#0B1238]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0B1238]/10 lg:to-[#0B1238]" />
                <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 ring-1 ring-white/20 backdrop-blur-xl">
                  <span className="flex -space-x-2">
                    {[10, 12].map((n) => <span key={n} className="size-9 overflow-hidden rounded-full ring-2 ring-[#0B1238]"><Photo src={IMG.campus(n)} alt="" className="size-full" /></span>)}
                  </span>
                  <span className="text-[13px] font-semibold">Graduation day at AMC</span>
                </div>
              </div>

              {/* Words + portal */}
              <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                <p className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60"><span className="size-1.5 rounded-full bg-[#27B6F7]" />Alumni</p>
                <h2 id="alum-title" className="mt-5 text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[44px]">
                  Our graduates, <span className={GRAD_LIGHT}>in their own words.</span>
                </h2>

                <ul className="mt-8 space-y-3">
                  {ALUMNI.map((a, i) => (
                    <motion.li
                      key={a.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.12 }}
                      className="rounded-[20px] bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur-sm"
                    >
                      <p className="text-[16px] font-medium leading-relaxed text-white/80">
                        <span aria-hidden className="mr-1 text-[22px] leading-none text-[#8FD3FF]">&ldquo;</span>
                        {a.before}<span className="font-semibold text-white">{a.mark}</span>{a.after}
                      </p>
                      <p className="mt-3 flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-[11px] font-bold">{initials(a.name)}</span>
                        <span className="text-[14px] font-semibold">{a.name}</span>
                        <span className="text-[13px] font-medium text-white/55">{a.batch}</span>
                      </p>
                    </motion.li>
                  ))}
                </ul>

                <a href={LINKS.alumni} target="_blank" rel="noreferrer" className="group mt-6 flex items-center justify-between gap-4 rounded-[20px] bg-white p-4 pl-5 text-ink transition-transform hover:-translate-y-0.5">
                  <span>
                    <span className="block text-[16px] font-semibold">Visit the AMC alumni portal</span>
                    <span className="block text-[13px] font-medium text-body">amcrcalumni.com</span>
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#1C74EC] text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="size-5" /></span>
                </a>
              </div>
            </div>
          </div>
        </Rise>
      </Container>
    </section>
  )
}
