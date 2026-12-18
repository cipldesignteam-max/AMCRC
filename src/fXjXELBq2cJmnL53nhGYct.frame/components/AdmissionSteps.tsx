import { openEligibility } from '../../shared/amc/EligibilityForm'
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ClipboardCheck, FileText, GraduationCap, MessagesSquare, Phone } from 'lucide-react'
import { CONTACT, type Navigate } from '../../shared/amc/site'
import { Container, EASE, SectionLabel } from '../../shared/amc/ui'
import { H2 } from './Heading'

/** Plain-language steps for parents: one title and one short line each. */
const STEPS = [
  { icon: ClipboardCheck, title: 'Check eligibility', desc: 'Age, subjects and English score.' },
  { icon: FileText, title: 'Apply & review', desc: 'Committee reviews grades.' },
  { icon: MessagesSquare, title: 'Informal interview', desc: 'In English, visa support.' },
  { icon: GraduationCap, title: 'Approve & enrol', desc: "Dean's approval, fees." },
]

export function AdmissionSteps(_: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`
  const mail = `mailto:${CONTACT.international}?subject=${encodeURIComponent('MBBS eligibility check')}`
  const rise = (d = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, ease: EASE, delay: d },
  })

  return (
    <section id="admissions" aria-labelledby="admissions-title" className="relative scroll-mt-24 overflow-hidden bg-white pb-8 pt-16 lg:pb-10 lg:pt-24">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 size-[560px] rounded-full bg-[radial-gradient(circle,#E3F2FF_0%,transparent_65%)]" />
      <Container className="relative">
        <motion.div {...rise()}>
          <SectionLabel>Admissions</SectionLabel>
          <H2 id="admissions-title" className="mt-3">
            Four steps to <em className="bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] bg-clip-text pr-[0.06em] text-transparent">your MBBS seat</em>
          </H2>
        </motion.div>

        <ol className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {/* Line joining the steps on wide screens */}
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
            className="absolute left-[12%] right-[12%] top-1/2 hidden h-px origin-left bg-gradient-to-r from-[#1C74EC] via-[#27B6F7] to-[#1C74EC] lg:block"
          />
          {STEPS.map((s, i) => (
            <motion.li key={s.title} {...rise(0.05 + i * 0.08)} className="relative">
              <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[22px] border border-line bg-white p-5 transition-[box-shadow,border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-24px_rgba(28,116,236,0.45)] sm:block sm:p-6">
                {/* Top edge that fills on hover */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="flex shrink-0 items-start justify-between sm:w-full">
                  <p className="w-10 bg-gradient-to-br from-[#0B1238] to-[#1C74EC] bg-clip-text font-serif text-[34px] italic leading-none text-transparent sm:w-auto sm:text-[44px]">{String(i + 1).padStart(2, '0')}</p>
                  <span className="hidden size-11 items-center justify-center rounded-2xl bg-sky-pale text-brand transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-[#1C74EC] group-hover:to-[#27B6F7] group-hover:text-white sm:flex">
                    <s.icon className="size-5" strokeWidth={1.8} />
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold leading-snug sm:mt-5">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-body sm:mt-1.5">{s.desc}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <span aria-hidden className="absolute -right-[16px] top-1/2 z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-white shadow-[0_6px_16px_-6px_rgba(28,116,236,0.8)] ring-4 ring-white lg:flex">
                  <ArrowRight className="size-3.5" strokeWidth={2.4} />
                </span>
              )}
            </motion.li>
          ))}
        </ol>

        {/* Intake strip */}
        <motion.div {...rise(0.2)} className="relative mt-4 flex flex-col gap-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#0B1238] via-[#13216A] to-[#1C4FC4] p-5 text-white shadow-[0_24px_50px_-24px_rgba(11,18,56,0.6)] sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:px-7">
          <span aria-hidden className="absolute -right-10 -top-20 size-64 rounded-full bg-[#27B6F7]/25 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <div aria-hidden className="flex gap-2">
              {['Jul', 'Sep'].map((m) => (
                <span key={m} className="flex w-12 flex-col overflow-hidden rounded-xl bg-white text-center shadow-sm">
                  <span className="bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white">Intake</span>
                  <span className="py-1.5 text-sm font-bold text-ink">{m}</span>
                </span>
              ))}
            </div>
            <p className="text-base font-semibold sm:text-lg">Intakes in July and September.</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <button type="button" onClick={openEligibility} className="btn-glass inline-flex min-h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-semibold">
              Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </button>
            <a href={tel} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10">
              <Phone className="size-4" /> Speak to a Counsellor
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
