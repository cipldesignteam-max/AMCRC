import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { LINKS } from '../../shared/amc/site'
import { AccreditorLogo, ACCREDITOR_LOGOS } from '../../shared/amc/blocks'
import { Container, EASE } from '../../shared/amc/ui'

/** Strongest first: who authorises us, then who lists us. */
const ITEMS: { id: string; name: string }[] = [
  { id: 'TEC', name: 'Tertiary Education Commission' },
  { id: 'MCM', name: 'Medical Council of Mauritius' },
  { id: 'WHO', name: 'WHO World Directory' },
  { id: 'MCI', name: 'NMC (India)' },
  { id: 'ECFMG', name: 'ECFMG' },
  { id: 'SAQA', name: 'SAQA' },
  { id: 'UTM', name: 'Univ. of Technology, Mauritius' },
  { id: 'GAME', name: 'GAME' },
]

/** Static logo grid straight after the hero, so trust is the first thing seen. */
export function Recognition() {
  const reduce = !!useReducedMotion()
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="scroll-mt-24 border-b border-line bg-white py-14 lg:py-20">
      <Container>
        <h2 id="recognition-title" className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-body">
          Recognised and listed by
        </h2>

        <ul className="mx-auto mt-8 grid max-w-[1040px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {ITEMS.map((it, i) => (
            <motion.li
              key={it.id}
              title={ACCREDITOR_LOGOS[it.id].full}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
              className="group flex min-h-[132px] flex-col items-center justify-center gap-3 rounded-[18px] border border-line bg-white px-3 py-5 text-center transition-[box-shadow,border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-transparent hover:shadow-soft"
            >
              <span className="flex h-12 items-center justify-center">
                <AccreditorLogo id={it.id} className="h-11 opacity-80 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0" />
              </span>
              <span className="text-[13px] font-medium leading-snug text-ink sm:text-sm">{it.name}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-balance text-sm text-body sm:whitespace-nowrap">
            Graduates are eligible to sit licensing exams including USMLE, LMCC, MRCP and <span className="whitespace-nowrap">FMGE / NEXT</span>.
          </p>
          <a
            href={LINKS.internshipLetter}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand"
          >
            <FileText className="size-4" strokeWidth={2} />
            <span className="underline-offset-4 group-hover:underline">Read the NMC letter (PDF)</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
