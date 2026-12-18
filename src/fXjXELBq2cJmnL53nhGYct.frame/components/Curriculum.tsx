import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight, ClipboardCheck, FileText, FlaskConical, Stethoscope } from 'lucide-react'
import { CONTACT, type Navigate } from '../../shared/amc/site'
import { Container, EASE, SectionLabel } from '../../shared/amc/ui'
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

const EXTRAS = [
  { icon: ClipboardCheck, t: 'Exam prep every term' },
  { icon: Stethoscope, t: '+1 yr internship (NMC)' },
  { icon: Award, t: 'FMGE/NExT · USMLE · MRCP' },
]

export function Curriculum(_: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const [sem, setSem] = useState(1)
  const active = phaseOf(sem)
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`
  const pdf = CURRICULUM_PDF || `mailto:${CONTACT.international}?subject=${encodeURIComponent('Full MBBS curriculum (PDF)')}`
  const rise = (d = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, ease: EASE, delay: d },
  })

  return (
    <section id="curriculum" aria-labelledby="curriculum-title" className="relative scroll-mt-24 overflow-hidden bg-[#0B1238] py-16 text-white lg:py-24">
      {/* Same atmosphere as Why AMC: soft glows and a faint grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 size-[560px] rounded-full bg-[#1C74EC]/25 blur-[120px]" />
        <div className="absolute -bottom-48 right-[-10%] size-[620px] rounded-full bg-[#27B6F7]/15 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      </div>

      <Container className="relative">
        <motion.div {...rise()}>
          <SectionLabel light>Curriculum</SectionLabel>
          <H2 id="curriculum-title" light className="mt-3">
            Your 5-year MBBS, <em className="bg-gradient-to-r from-[#7CC4F8] to-[#27B6F7] bg-clip-text pr-[0.06em] text-transparent">semester by semester</em>
          </H2>
          <p className="mt-3 text-[17px] text-white/70">10 semesters in 3 phases, followed by a 1-year internship.</p>
        </motion.div>

        {/* Phases */}
        <ol className="mt-10 grid gap-3 md:grid-cols-3 lg:mt-12 lg:gap-4">
          {PHASES.map((ph, i) => {
            const on = ph === active
            return (
              <motion.li key={ph.name} {...rise(0.05 + i * 0.06)}>
                <button
                  type="button"
                  onClick={() => setSem(ph.sems[0])}
                  aria-pressed={on}
                  className={`relative flex h-full w-full flex-col items-start overflow-hidden rounded-[20px] border p-5 pt-6 text-left backdrop-blur-sm transition-[background-color,border-color,box-shadow] duration-300 sm:p-6 sm:pt-7 ${
                    on
                      ? 'border-[#27B6F7]/60 bg-white/[0.09] shadow-[0_0_0_1px_rgba(39,182,247,0.25),0_24px_60px_-24px_rgba(28,116,236,0.7)]'
                      : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]'
                  }`}
                >
                  <span aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${ph.bar} ${on ? '' : 'opacity-60'}`} />
                  <span className={`text-sm ${on ? 'text-[#7CC4F8]' : 'text-white/60'}`}>{ph.range} · {ph.years}</span>
                  <span className="mt-1 text-lg font-semibold text-white">{ph.name}</span>
                  <span className="mt-1 text-[15px] leading-relaxed text-white/70">{ph.subjects.join(' · ')}</span>
                </button>
              </motion.li>
            )
          })}
        </ol>

        {/* Semester tabs */}
        <div role="tablist" aria-label="Semesters" className="-mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden">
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
                className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-medium transition-all duration-200 ${
                  on
                    ? 'bg-white text-ink shadow-[0_0_24px_rgba(39,182,247,0.45)]'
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
            <div key={s} role="tabpanel" id={`sem-panel-${s}`} aria-labelledby={`sem-tab-${s}`} hidden={s !== sem} className="mt-4">
              <motion.div
                key={sem === s ? `on-${s}` : `off-${s}`}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="rounded-[20px] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#7CC4F8]">Year {Math.ceil(s / 2)} · {ph.name}</p>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.01em] text-white">Semester {s} · {SEM_TITLE[s] ?? `${ph.name} phase`}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" aria-label="Previous semester" disabled={s === 1} onClick={() => setSem(s - 1)} className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/10 disabled:opacity-30">
                      <ChevronLeft className="size-4" />
                    </button>
                    <button type="button" aria-label="Next semester" disabled={s === 10} onClick={() => setSem(s + 1)} className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/10 disabled:opacity-30">
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>
                <dl className="mt-6 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {rows.map(([Icon, k, v]) => (
                    <div key={k} className="flex gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1C74EC]/20 text-[#7CC4F8] ring-1 ring-[#27B6F7]/25">
                        <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden />
                      </span>
                      <div>
                        <dt className="text-[15px] font-semibold text-white">{k}</dt>
                        <dd className="mt-0.5 text-[15px] leading-relaxed text-white/70">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </div>
          )
        })}

        {/* Extras */}
        <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:gap-4">
          {EXTRAS.map((e) => (
            <li key={e.t} className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-white/[0.04] px-5 py-4 text-[15px] font-semibold text-white">
              <e.icon className="size-5 shrink-0 text-[#7CC4F8]" strokeWidth={1.8} aria-hidden />
              {e.t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={pdf} target={CURRICULUM_PDF ? '_blank' : undefined} rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-white/90">
            <FileText className="size-4" /> Download full curriculum (PDF)
          </a>
          <a href={tel} className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-[#7CC4F8] hover:text-white">
            Speak to a Counsellor <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
