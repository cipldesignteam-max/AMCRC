'use client'
/**
 * Admissions: built only from amcrc.org requirements, process, fees, refund and
 * application pages (and the online-application links on contact.html).
 */
import { openEligibility } from '../../shared/amc/EligibilityForm'
import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Download, Mail, Plus, RotateCcw, ShieldCheck } from 'lucide-react'

import { Container, CountUp, EASE } from '../../shared/amc/ui'
import { CONTACT, IMG, LINKS } from '../../shared/amc/site'
import {
  ChapterBar, HeroButton, InnerPage, MUTE, NextSteps, PageHero, Rise, SplitHead, scrollToChapter,
} from '../_ui/editorial'

const CHAPTERS = [
  { id: 'adm-eligibility', n: '01', label: 'Eligibility' },
  { id: 'adm-process', n: '02', label: 'Process' },
  { id: 'adm-fees', n: '03', label: 'Fees' },
  { id: 'adm-refund', n: '04', label: 'Refunds' },
  { id: 'adm-apply', n: '05', label: 'Apply' },
]

const SCALE = [
  { g: 'A+', m: '90–100', p: 10 }, { g: 'A', m: '80–89', p: 9 }, { g: 'B', m: '70–79', p: 8 },
  { g: 'C', m: '60–69', p: 7 }, { g: 'D', m: '50–59', p: 6 }, { g: 'E', m: '40–49', p: 4 },
]

const EQUIVALENTS = [
  '10+2 Higher Secondary or ISC after 12 years of study, the last two in Physics, Chemistry, Biology and Mathematics or another elective, with English at NCERT core level',
  'An intermediate Science examination of an Indian university or board, with Physics, Chemistry, Biology (with practicals) and English',
  'A pre-professional or pre-medical examination',
  'The first year of a three-year degree course, with a university examination',
  'A B.Sc. with two of Physics, Chemistry or Biology, plus the earlier qualifying subjects',
]

const STEPS = [
  { title: 'Scrutiny of information', text: 'The Admissions Committee reviews high-school courses, grades in the graduating examination and overall suitability, and asks for any further documents.' },
  { title: 'Short-listing', text: 'Short-listed applicants are told the date and time of a personal interview. AMC helps students from outside Mauritius with visa arrangements.' },
  { title: 'Personal interview', text: 'Held by the Admissions Committee in English, in an informal atmosphere. The Committee then makes its recommendation to the Dean.' },
  { title: 'Dean’s approval', text: 'The Dean finalises admissions. The Dean’s decision is final.' },
  { title: 'Medical fitness', text: 'Admitted students submit a medical fitness certificate soon after registering on the university rolls.' },
  { title: 'Enrolment', text: 'Selected candidates enrol within the time given in their selection notice, with payment of the prescribed fees.' },
]

const MONTHLY = [
  { label: 'Accommodation', amount: '7,000', note: 'Subject to availability' },
  { label: 'Food', amount: '5,000', note: 'Hostel mess' },
  { label: 'Transport', amount: '4,000', note: 'Mandatory for all' },
]

const REFUND = [
  { when: 'Before classes start', rule: 'Tuition is refunded, less USD 2,000.' },
  { when: 'Within the first month of classes', rule: 'The first instalment is not refunded.' },
  { when: 'After the first month', rule: 'The entire fees under the agreed payment plan are payable, except the hostel fee.' },
]

const FORMS = [
  { title: 'Application for MBBS Admission: Form 1', file: 'Application%20for%20MBBS%20Admission%20-%20Form%201.pdf' },
  { title: 'Application for MBBS Admission: Form 2', file: 'Application%20for%20MBBS%20Admission%20-%20Form%202.pdf' },
  { title: 'Visa application', file: 'Visa%20application.pdf' },
  { title: 'Undertaking letter by parent', file: 'Undertaking%20letter%20by%20Parent.pdf' },
  { title: 'Undertaking letter by student', file: 'Undertaking%20letter%20by%20Student.pdf' },
  { title: 'Application for hostel accommodation', file: 'Application%20for%20hostel%20accommodation.pdf' },
]
const FORMS_BASE = 'https://amcrc.org/assets/forms/'

const NEXT = [
  { label: 'Academics', text: 'Ten semesters, three phases, the internship.', href: '/academics' },
  { label: 'Student life', text: 'Hostels, house rules and life in Mauritius.', href: '/students' },
  { label: 'Contact us', text: 'Phone, email and admission centres in India.', href: '/contact' },
]

export default function AdmissionsApp() {
  return (
    <InnerPage route="admissions">
      <PageHero
        crumb="Admissions"
        image={IMG.campus(1)}
        line1="Admissions,"
        line2={<em>step by step.</em>}
        facts={[
          ['Intakes', 'July and September'],
          ['Deadlines', 'Last working day of June (July) and of August (September)'],
          ['Minimum age', '17 years by 31 December of the year of admission'],
          ['Interview', 'In English, with visa support for overseas students'],
        ]}
        actions={<>
          <HeroButton onClick={openEligibility}>Check Eligibility</HeroButton>
          <HeroButton ghost onClick={() => scrollToChapter('adm-apply')}>Download the forms</HeroButton>
        </>}
        next={{ label: 'Start with eligibility', id: 'adm-eligibility' }}
      />
      <ChapterBar chapters={CHAPTERS} />
      <Eligibility />
      <Process />
      <Fees />
      <Refunds />
      <Apply />
      <NextSteps items={NEXT} />
    </InnerPage>
  )
}

/* ---------------------------------------------------------------- shared bits */

const CHECKS = [
  { k: 'Minimum age', n: '17', u: 'years', d: 'On or before 31 December of the year your child joins.', bg: 'bg-[#E9ECF2]', label: 'text-body', num: 'text-ink', unit: 'text-body', copy: 'text-ink' },
  { k: 'Grades', n: '21', u: 'points', d: 'Three subjects at one sitting, two of them sciences, at A-level or equivalent.', bg: 'bg-[#BFE3FF]', label: 'text-ink/70', num: 'text-ink', unit: 'text-ink/70', copy: 'text-ink' },
  { k: 'English', n: '7.0', u: 'IELTS', d: 'Or TOEFL 550 paper / 79 internet, or O-level English credit with AS-level General Paper.', bg: 'bg-[#0B1238]', label: 'text-[#8FD3FF]', num: 'text-white', unit: 'text-white/80', copy: 'text-white' },
]

function Fold({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-ink">
        {title}
        <Plus className="size-5 shrink-0 text-body transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  )
}

/* ---------------------------------------------------------------- 01 eligibility */

function GradeSelect({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-body">{label}</span>
      <span className="relative">
        <select
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-12 w-full cursor-pointer appearance-none rounded-xl bg-alt pl-4 pr-8 text-[16px] font-medium text-ink ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-[#1C74EC]"
        >
          {SCALE.map((s, i) => <option key={s.g} value={i}>{s.g}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-body" />
      </span>
    </label>
  )
}

function Eligibility() {
  const [grades, setGrades] = useState([3, 3, 3]) // C, C, C = 21
  const total = grades.reduce((s, g) => s + SCALE[g].p, 0)
  const ok = total >= 21
  const set = (k: number) => (v: number) => setGrades((g) => g.map((x, i) => (i === k ? v : x)))

  return (
    <section id="adm-eligibility" aria-labelledby="elig-title" className="scroll-mt-36 pb-14 pt-16 lg:pb-20 lg:pt-24">
      <Container>
        <SplitHead label="Eligibility" id="elig-title" sub="If the answer to all three is yes, your child can apply.">
          Three things to check, <span className={MUTE}>before anything else.</span>
        </SplitHead>

        <Rise className="mt-10 lg:mt-14">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-30px_rgba(11,18,56,0.35)] ring-1 ring-black/[0.04]">
            {/* The three checks */}
            <div className="relative bg-[#0B1238] text-white">
              <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 size-[380px] rounded-full bg-[#1C74EC]/35 blur-[100px]" />
              <ol className="relative grid md:grid-cols-3">
                {CHECKS.map((c, i) => (
                  <li key={c.k} className={`px-6 py-8 sm:px-9 sm:py-10 ${i ? 'border-t border-white/10 md:border-l md:border-t-0' : ''}`}>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8FD3FF]">{c.k}</p>
                    <p className="mt-6 flex items-baseline gap-2 leading-none">
                      <span className="text-[64px] font-light tracking-[-0.06em] sm:text-[76px]">{c.n}</span>
                      <span className="text-[18px] font-medium text-white/90">{c.u}</span>
                    </p>
                    <p className="mt-5 max-w-[300px] text-[15px] font-medium leading-relaxed text-white/80">{c.d}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Calculator */}
            <div className="grid items-end gap-6 px-6 py-6 sm:px-9 sm:py-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
              <div>
                <p className="text-[16px] font-semibold text-ink">Try your child&rsquo;s grades</p>
                <div className="mt-3 grid max-w-[580px] grid-cols-3 gap-2.5">
                  <GradeSelect label="Science 1" value={grades[0]} onChange={set(0)} />
                  <GradeSelect label="Science 2" value={grades[1]} onChange={set(1)} />
                  <GradeSelect label="Third" value={grades[2]} onChange={set(2)} />
                </div>
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-line pt-5 lg:justify-end lg:border-0 lg:pt-0" aria-live="polite">
                <p className="leading-none text-ink">
                  <span className="text-[56px] font-light tracking-[-0.06em]">{total}</span>
                  <span className="ml-1 text-[17px] font-medium text-body">/ 30</span>
                </p>
                <p className={`mb-1.5 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-semibold ${ok ? 'bg-[#1C74EC] text-white' : 'bg-[#E9B949] text-[#3d2c06]'}`}>
                  {ok ? <><Check className="size-4" strokeWidth={3} />Enough</> : <>{21 - total} short of 21</>}
                </p>
              </div>
            </div>
          </div>
        </Rise>

        <div className="mt-10 grid gap-x-12 border-t border-line lg:mt-12 lg:grid-cols-2">
          <Fold title={<span>Studying in India? <span className="text-body">Five qualifications that count</span></span>}>
            <ol className="space-y-3">
              {EQUIVALENTS.map((e, i) => (
                <li key={e} className="flex gap-4 text-[15px] leading-relaxed text-ink"><span className="w-4 shrink-0 text-[#1C74EC]">{String.fromCharCode(97 + i)}</span>{e}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-body">If the 10+2 course content is not as prescribed, one year of pre-professional training is required.</p>
          </Fold>
          <Fold title="How grades become points">
            <table className="w-full text-left text-[15px]">
              <tbody>
                {SCALE.map((s) => (
                  <tr key={s.g} className="border-b border-line last:border-0">
                    <td className="py-2 font-medium text-ink">{s.g}</td>
                    <td className="py-2 text-body">{s.m} marks</td>
                    <td className="py-2 text-right text-ink">{s.p} points</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-body">Foreign students must also meet the rules of the country where they plan to practise.</p>
          </Fold>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 02 process */

function Process() {
  const reduce = !!useReducedMotion()
  return (
    <section id="adm-process" aria-labelledby="proc-title" className="scroll-mt-36 py-14 lg:py-20">
      <Container>
        <SplitHead label="The process" id="proc-title">
          From application to enrolment, <span className="text-[#1C74EC]">in six steps.</span>
        </SplitHead>

        <Rise className="mt-10 lg:mt-14">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-30px_rgba(11,18,56,0.3)] ring-1 ring-black/[0.04]">
            {/* Timeline */}
            <ol className="relative grid gap-y-8 px-6 py-8 sm:px-9 sm:py-10 md:grid-cols-3 md:gap-x-8 xl:grid-cols-6 xl:gap-x-6">
              {/* connecting line: vertical on phones, across the row on wide screens */}
              <motion.span
                aria-hidden
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1.4, ease: EASE }}
                className="absolute left-9 right-9 top-[60px] hidden h-px origin-left bg-gradient-to-r from-[#1C74EC] via-[#27B6F7] to-[#1C74EC]/20 xl:block"
              />
              <span aria-hidden className="absolute bottom-10 left-[43px] top-12 w-px bg-gradient-to-b from-[#1C74EC] to-[#1C74EC]/15 md:hidden" />
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, ease: EASE, delay: 0.15 + i * 0.1 }}
                  className="relative grid grid-cols-[40px_1fr] gap-4 md:block"
                >
                  <span className={`relative z-10 flex size-10 items-center justify-center rounded-full text-[14px] font-semibold ring-[6px] ring-white ${i === 5 ? 'bg-[#1C74EC] text-white' : 'bg-[#0B1238] text-white'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="md:mt-5">
                    <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-ink">{s.title}</h3>
                    <p className="mt-2 text-[14px] font-medium leading-relaxed text-body">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Intakes */}
            <div className="relative grid bg-[#0B1238] text-white sm:grid-cols-2">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#1C74EC]/35 blur-[90px]" />
              {[['July', 'Apply by the last working day of June'], ['September', 'Apply by the last working day of August']].map(([m, d], i) => (
                <div key={m} className={`relative flex items-center gap-5 px-6 py-6 sm:px-9 ${i ? 'border-t border-white/10 sm:border-l sm:border-t-0' : ''}`}>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#8FD3FF] ring-1 ring-white/15"><CalendarDays className="size-5" /></span>
                  <p>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8FD3FF]">Intake</span>
                    <span className="mt-1 block text-[26px] font-light leading-none tracking-[-0.03em]">{m}</span>
                    <span className="mt-1.5 block text-[14px] font-medium text-white/75">{d}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Rise>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 03 fees */

const LIVING = [
  { ...MONTHLY[0], c: 'bg-[#1C74EC]' },
  { ...MONTHLY[1], c: 'bg-[#27B6F7]' },
  { ...MONTHLY[2], c: 'bg-[#8FD3FF]' },
]
const num = (s: string) => Number(s.replace(/,/g, ''))
const LIVING_TOTAL = LIVING.reduce((s, m) => s + num(m.amount), 0)

function Fees() {
  const mail = `mailto:${CONTACT.international}?subject=${encodeURIComponent('MBBS fees for international students')}`
  const reduce = !!useReducedMotion()
  return (
    <section id="adm-fees" aria-labelledby="fees-title" className="scroll-mt-36 py-10 lg:py-12">
      <Container>
        <SplitHead label="Fees" id="fees-title" sub="Mauritian students. Amounts in MUR.">
          What a family should plan for, <span className="text-[#1C74EC]">term by term.</span>
        </SplitHead>

        <Rise className="mt-8">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0B1238] text-white">
            {/* Atmosphere */}
            <div aria-hidden className="pointer-events-none absolute -left-24 -top-32 size-[420px] rounded-full bg-[#1C74EC]/30 blur-[110px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 right-10 size-[360px] rounded-full bg-[#27B6F7]/15 blur-[110px]" />
            <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-[0.06]" />

            <div className="relative grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* Tuition */}
              <div className="px-6 py-7 sm:px-9 sm:py-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8FD3FF]">Tuition, per term</p>
                  <a href={mail} className="group inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pl-3.5 pr-1 text-[13px] font-medium text-white ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white hover:text-ink">
                    International fees: to be confirmed
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#1C74EC] text-white"><Mail className="size-3.5" /></span>
                  </a>
                </div>
                <p className="mt-4 flex items-baseline gap-2 leading-none">
                  <span className="text-[56px] font-semibold tracking-[-0.055em] sm:text-[72px]"><CountUp to={161000} /></span>
                  <span className="text-[16px] font-medium text-[#8FD3FF]">MUR</span>
                </p>

                {/* Ten terms across five years */}
                <div className="mt-6">
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((y) => (
                      <div key={y}>
                        <div className="grid grid-cols-2 gap-1">
                          {[0, 1].map((t) => (
                            <motion.span
                              key={t}
                              initial={reduce ? false : { scaleY: 0 }}
                              whileInView={{ scaleY: 1 }}
                              viewport={{ once: true, margin: '-40px' }}
                              transition={{ duration: 0.5, ease: EASE, delay: 0.1 + ((y - 1) * 2 + t) * 0.05 }}
                              className="block h-7 origin-bottom rounded-md bg-gradient-to-t from-[#1C74EC] to-[#27B6F7]"
                            />
                          ))}
                        </div>
                        <p className="mt-1.5 text-[11px] font-medium text-white/55">Year {y}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[14px] font-medium leading-snug text-white/80">
                    <span className="text-white">Paid annually, 10 terms over 5 years.</span> Includes examination and affiliation fees, registration, and lab and ICT charges.
                  </p>
                </div>
              </div>

              {/* Living costs */}
              <div className="border-t border-white/10 px-6 py-7 sm:px-9 sm:py-8 lg:border-l lg:border-t-0">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8FD3FF]">Living costs, per month</p>
                <p className="mt-4 flex items-baseline gap-2 leading-none">
                  <span className="text-[44px] font-semibold tracking-[-0.05em] sm:text-[52px]">{LIVING_TOTAL.toLocaleString('en-GB')}</span>
                  <span className="text-[14px] font-medium text-white/60">MUR, paid in advance</span>
                </p>
                <div aria-hidden className="mt-6 flex h-2.5 gap-1 overflow-hidden rounded-full">
                  {LIVING.map((m, i) => (
                    <motion.span
                      key={m.label}
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.12 }}
                      className={`origin-left rounded-full ${m.c}`}
                      style={{ flex: num(m.amount) }}
                    />
                  ))}
                </div>
                <ul className="mt-4 divide-y divide-white/10">
                  {LIVING.map((m) => (
                    <li key={m.label} className="flex items-center gap-3 py-2.5">
                      <span className={`size-2.5 shrink-0 rounded-full ${m.c}`} />
                      <span className="flex-1 text-[15px] font-medium leading-tight">{m.label} <span className="block text-[13px] font-medium text-white/55 sm:ml-1 sm:inline">{m.note}</span></span>
                      <span className="text-[18px] font-semibold tabular-nums tracking-[-0.02em]">{m.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* One-off charges */}
            <div className="relative grid border-t border-white/10 bg-white/[0.03] sm:grid-cols-2">
              {[
                { icon: ShieldCheck, k: 'Caution money', v: '100,000', note: 'Paid at admission, refunded when dues are cleared.' },
                { icon: RotateCcw, k: 'Resit', v: '3,000', note: 'Per subject, charged extra.' },
              ].map((c, i) => (
                <div key={c.k} className={`flex items-center gap-4 px-6 py-4 sm:px-9 ${i ? 'border-t border-white/10 sm:border-l sm:border-t-0' : ''}`}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#8FD3FF] ring-1 ring-white/10"><c.icon className="size-[18px]" /></span>
                  <p className="text-[14px] font-medium leading-snug text-white/75">
                    <span className="block text-[15px] font-semibold text-white">{c.k} <span className="tabular-nums">{c.v}</span></span>{c.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Rise>
        <p className="mt-3 text-[14px] font-medium leading-relaxed text-ink">
          A payment plan is signed at admission. Every student lives in an AMC hostel for the first two semesters.{' '}
          <a href="/students#stu-housing" className="font-semibold text-[#1C74EC] hover:underline">See the hostels</a>
        </p>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 04 refunds */

const REFUND_LEVEL = [92, 55, 6]

function Refunds() {
  const reduce = !!useReducedMotion()
  return (
    <section id="adm-refund" aria-labelledby="refund-title" className="scroll-mt-36 py-14 lg:py-20">
      <Container>
        <SplitHead
          label="Refund policy"
          id="refund-title"
          sub="Claims are made in writing at the registration office, with the original fee receipt. Refunds are made only after all dues to the college are cleared."
        >
          The earlier you withdraw, <span className={MUTE}>the more comes back.</span>
        </SplitHead>

        <ol className="mt-10 grid gap-x-10 sm:grid-cols-3 lg:mt-14 lg:ml-[300px]">
          {REFUND.map((r, i) => (
            <Rise key={r.when} delay={i * 0.08}>
              <li className="pb-6">
                <div className="h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${REFUND_LEVEL[i]}%` }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.15 }}
                    className="h-full rounded-full bg-[#1C74EC]"
                  />
                </div>
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-ink">{r.when}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{r.rule}</p>
              </li>
            </Rise>
          ))}
        </ol>
        <p className="text-[13px] text-body lg:ml-[300px]">Bars show the order, not exact amounts.</p>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- 05 apply */

function Apply() {
  const [done, setDone] = useState<string[]>([])
  useEffect(() => {
    try { setDone(JSON.parse(localStorage.getItem('amc-forms') || '[]')) } catch { /* ignore */ }
  }, [])
  const toggle = (f: string) => setDone((d) => {
    const next = d.includes(f) ? d.filter((x) => x !== f) : [...d, f]
    try { localStorage.setItem('amc-forms', JSON.stringify(next)) } catch { /* ignore */ }
    return next
  })

  return (
    <section id="adm-apply" aria-labelledby="apply-title" className="scroll-mt-36 py-14 lg:py-20">
      <Container>
        <SplitHead label="Apply" id="apply-title">
          Two ways to apply, <span className={MUTE}>online or by post.</span>
        </SplitHead>

        <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-3">
          {/* Online */}
          <Rise className="flex flex-col rounded-[24px] bg-[#E9ECF2] p-6 sm:p-7">
            <p className="text-[13px] font-medium text-body">Online · for Indian and South African students</p>
            <div className="mt-auto pt-10">
              {[['Indian students', LINKS.indian], ['South African students', LINKS.southAfrican]].map(([k, href]) => (
                <a key={k} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border-t border-ink/10 py-4 text-[22px] tracking-[-0.02em] text-ink">
                  {k}
                  <span className="flex size-10 items-center justify-center rounded-full bg-white transition-colors group-hover:bg-[#1C74EC] group-hover:text-white"><ArrowUpRight className="size-[18px]" /></span>
                </a>
              ))}
            </div>
          </Rise>

          {/* Forms */}
          <Rise delay={0.06} className="rounded-[24px] bg-white p-6 ring-1 ring-black/[0.05] sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-body">By post · the forms</p>
                <p className="mt-1 text-sm text-ink">{done.length} of {FORMS.length} ticked</p>
              </div>
              <a href={`${FORMS_BASE}all_forms.zip`} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-ink/85">
                <Download className="size-3.5" /> All (ZIP)
              </a>
            </div>
            <ul className="mt-4">
              {FORMS.map((f) => {
                const on = done.includes(f.file)
                return (
                  <li key={f.file} className="flex items-center gap-3 border-t border-line py-2.5">
                    <button
                      type="button" role="checkbox" aria-checked={on} aria-label={`Mark "${f.title}" as done`} onClick={() => toggle(f.file)}
                      className={`flex size-6 shrink-0 items-center justify-center rounded-md transition-colors ${on ? 'bg-[#1C74EC] text-white' : 'ring-1 ring-ink/25 hover:ring-[#1C74EC]'}`}
                    >
                      {on && <Check className="size-3.5" strokeWidth={3} />}
                    </button>
                    <span className={`flex-1 text-[14px] ${on ? 'text-body line-through decoration-ink/30' : 'text-ink'}`}>{f.title}</span>
                    <a href={FORMS_BASE + f.file} target="_blank" rel="noreferrer" aria-label={`Download ${f.title}`} className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#1C74EC] transition-colors hover:bg-[#1C74EC] hover:text-white">
                      <Download className="size-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </Rise>

          {/* Address */}
          <Rise delay={0.12} className="flex flex-col rounded-[24px] bg-[#BFE3FF] p-6 text-ink sm:p-7">
            <p className="text-[13px] font-medium text-ink/60">Send the originals to</p>
            <address className="mt-auto pt-10 not-italic">
              <p className="text-[26px] leading-tight tracking-[-0.02em]">Director of Admissions</p>
              <p className="mt-1 text-ink/70">Anna Medical College</p>
              <p className="mt-5 text-[16px] leading-relaxed">No 28 Luxor Building<br />Labourdonnais Street<br />Port Louis, Mauritius</p>
            </address>
            <p className="mt-6 border-t border-ink/15 pt-4 text-[13px] leading-relaxed text-ink/70">Completed forms in original, with the required documents.</p>
          </Rise>
        </div>
      </Container>
    </section>
  )
}
