import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, ClipboardCheck, Download, FlaskConical, Stethoscope } from 'lucide-react'
import { CONTACT, type Navigate } from '../../shared/amc/site'
import { Container, EASE, SectionLabel, GRAD_LIGHT } from '../../shared/amc/ui'
import { H2 } from './Heading'

/** Set when the college supplies the PDF; until then the button asks admissions for it by email. */
const CURRICULUM_PDF = ''

const PHASES = [
  { sems: [1, 2], range: 'Sem 1–2', years: 'Year 1', name: 'Pre-clinical', subjects: ['Anatomy', 'Physiology', 'Biochemistry'], bar: 'from-[#1C74EC] to-[#2E8FF0]' },
  { sems: [3, 4, 5], range: 'Sem 3–5', years: 'Years 2–3', name: 'Para-clinical', subjects: ['Pharmacology', 'Microbiology', 'Pathology', 'Forensic Med.'], bar: 'from-[#2E8FF0] to-[#27B6F7]' },
  { sems: [6, 7, 8, 9, 10], range: 'Sem 6–10', years: 'Years 3–5', name: 'Clinical', subjects: ['Medicine', 'Surgery', 'OBG', 'Paediatrics and more'], bar: 'from-[#27B6F7] to-[#7CC4F8]' },
]
const phaseOf = (s: number) => PHASES.find((p) => p.sems.includes(s))!
const SEM_TITLE: Record<number, string> = { 1: 'Foundations of the human body' }
const SEMS = Array.from({ length: 10 }, (_, k) => k + 1)

export function Curriculum(_: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const [sem, setSem] = useState(1)
  const active = phaseOf(sem)
  const pdf = CURRICULUM_PDF || `mailto:${CONTACT.international}?subject=${encodeURIComponent('Full MBBS curriculum (PDF)')}`
  const rise = (d = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, ease: EASE, delay: d },
  })

  return (
    <section id="curriculum" aria-labelledby="curriculum-title" className="relative scroll-mt-24 overflow-hidden bg-[#0B1238] py-10 text-white lg:py-10">
      {/* Same atmosphere as Why AMC: soft glows and a faint grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 size-[560px] rounded-full bg-[#1C74EC]/25 blur-[120px]" />
        <div className="absolute -bottom-48 right-[-10%] size-[620px] rounded-full bg-[#27B6F7]/15 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      </div>

      <Container className="relative">
        <motion.div {...rise()} className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div>
            <SectionLabel light>Curriculum</SectionLabel>
            <H2 id="curriculum-title" light className="mt-1.5 lg:mt-2">
              Your 5-year MBBS, <em className={GRAD_LIGHT}>semester by semester</em>
            </H2>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-white/70 lg:mt-0 lg:max-w-[250px] lg:pb-1 lg:text-base">10 semesters in 3 phases, followed by a 1-year internship.</p>
        </motion.div>

        {/* One screen: phases on the left, the chosen semester on the right at full height (stacked below lg) */}
        <div className="mt-5 grid gap-3 lg:mt-6 lg:grid-cols-[minmax(0,410px)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-4">
          {/* Phases */}
          <ol className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-1">
            {PHASES.map((ph, i) => {
              const on = ph === active
              return (
                <motion.li key={ph.name} {...rise(0.05 + i * 0.06)}>
                  <button
                    type="button"
                    onClick={() => setSem(ph.sems[0])}
                    aria-pressed={on}
                    className={`relative flex h-full w-full flex-col items-start justify-center overflow-hidden rounded-[16px] border px-3 py-3 text-left backdrop-blur-sm transition-[background-color,border-color] duration-300 sm:px-5 lg:rounded-[20px] lg:py-4 lg:pl-6 ${
                      on ? 'border-[#27B6F7]/60 bg-white/[0.09]' : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]'
                    }`}
                  >
                    <span aria-hidden className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-1 ${ph.bar} ${on ? '' : 'opacity-40'}`} />
                    <span className={`text-[12px] sm:text-sm ${on ? 'text-[#7CC4F8]' : 'text-white/60'}`}>{ph.range}<span className="hidden sm:inline"> · {ph.years}</span></span>
                    <span className="mt-0.5 text-[14px] font-semibold text-white sm:text-lg">{ph.name}</span>
                    <span className="mt-0.5 hidden text-[13px] leading-relaxed text-white/70 lg:block">{ph.subjects.join(' · ')}</span>
                  </button>
                </motion.li>
              )
            })}
          </ol>

          {/* Semesters */}
          <motion.div {...rise(0.15)} className="flex min-w-0 flex-col rounded-[20px] lg:col-start-2 lg:row-span-2 lg:row-start-1 border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm sm:p-6">
            <div role="tablist" aria-label="Semesters" className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
              {SEMS.map((s) => {
                const on = s === sem
                const inPhase = active.sems.includes(s)
                return (
                  <button
                    key={s}
                    role="tab"
                    id={`sem-tab-${s}`}
                    aria-selected={on}
                    aria-controls={`sem-panel-${s}`}
                    onClick={() => setSem(s)}
                    className={`min-h-10 whitespace-nowrap rounded-full text-[13px] font-medium transition-colors duration-200 ${
                      on
                        ? 'bg-white text-ink'
                        : inPhase
                          ? 'border border-[#27B6F7]/40 bg-[#1C74EC]/15 text-white hover:bg-[#1C74EC]/25'
                          : 'border border-white/15 text-white/75 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    Sem {s}
                  </button>
                )
              })}
            </div>

            {/* Selected semester; every semester stays in the HTML */}
            {SEMS.map((s) => {
              const ph = phaseOf(s)
              const rows: [typeof BookOpen, string, string][] = [
                [BookOpen, 'Subjects', ph.subjects.join(', ')],
                [FlaskConical, 'Labs', 'Practicals [confirm]'],
                [Stethoscope, 'Clinical', ph.name === 'Clinical' ? 'Hospital rotations [confirm]' : 'Early visits [confirm]'],
                [ClipboardCheck, 'Assessment', 'Exams [confirm]'],
              ]
              return (
                <div key={s} role="tabpanel" id={`sem-panel-${s}`} aria-labelledby={`sem-tab-${s}`} hidden={s !== sem} className="mt-4 sm:mt-5 lg:flex lg:flex-1 lg:flex-col">
                  <motion.div
                    className="lg:flex lg:flex-1 lg:flex-col"
                    key={sem === s ? `on-${s}` : `off-${s}`}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[13px] font-medium text-[#7CC4F8] sm:text-sm">Year {Math.ceil(s / 2)} · {ph.name}</p>
                        <h3 className="mt-0.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-white sm:text-xl lg:text-2xl">Semester {s} · {SEM_TITLE[s] ?? `${ph.name} phase`}</h3>
                      </div>
                      <div className="hidden shrink-0 gap-2 sm:flex">
                        <button type="button" aria-label="Previous semester" disabled={s === 1} onClick={() => setSem(s - 1)} className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/10 disabled:opacity-30">
                          <ChevronLeft className="size-4" />
                        </button>
                        <button type="button" aria-label="Next semester" disabled={s === 10} onClick={() => setSem(s + 1)} className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/10 disabled:opacity-30">
                          <ChevronRight className="size-4" />
                        </button>
                      </div>
                    </div>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-white/10 pt-4 sm:gap-3 sm:pt-5 lg:flex-1 lg:auto-rows-fr">
                      {rows.map(([Icon, k, v]) => (
                        <div key={k} className="flex gap-3 sm:items-center sm:rounded-2xl sm:bg-white/[0.05] sm:px-4 sm:py-2.5 lg:gap-4 lg:px-5">
                          <span className="hidden size-10 shrink-0 items-center justify-center rounded-xl bg-[#1C74EC]/20 lg:size-12 text-[#7CC4F8] ring-1 ring-[#27B6F7]/25 sm:flex">
                            <Icon className="size-[18px] lg:size-[22px]" strokeWidth={1.8} aria-hidden />
                          </span>
                          <div>
                            <dt className="text-[14px] font-semibold text-white sm:text-[15px] lg:text-[17px]">{k}</dt>
                            <dd className="mt-0.5 text-[13px] leading-snug text-white/70 sm:text-[15px]">{v}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>

          {/* Actions: under the phases on lg, last on smaller screens */}
          <div className="mt-2 grid grid-cols-2 gap-2.5 sm:max-w-[410px] sm:gap-3 lg:col-start-1 lg:row-start-2 lg:max-w-none">
            <a href="/eligibility" className="btn-glass inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-transform duration-150 ease-out active:scale-[0.97]">
              Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </a>
            <a href={pdf} aria-label="Download PDF of the full curriculum" target={CURRICULUM_PDF ? '_blank' : undefined} rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 px-4 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10">
              <Download className="size-4" strokeWidth={2} /> Download PDF
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
