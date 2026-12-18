import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE, FramedVisual } from '../../shared/amc/ui'

const PHASES = [
  { name: 'Preclinical', tag: 'I MBBS', sem: 2, subjects: 'Anatomy · Physiology · Biochemistry' },
  { name: 'Paraclinical', tag: 'II MBBS', sem: 3, subjects: 'Pharmacology · Microbiology · Pathology · Forensic Med.' },
  { name: 'Clinical', tag: 'III MBBS', sem: 5, subjects: 'Medicine · Surgery · OBG · Paediatrics & more' },
]

export function CurriculumTracker() {
  const reduce = useReducedMotion()
  return (
    <div className="relative">
      <FramedVisual inner="p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[15px] text-body">Curriculum tracker</p>
            <p className="text-lg font-medium">MBBS · 10 semesters</p>
          </div>
          <span className="rounded-full bg-sky-pale px-3 py-1 text-xs font-medium text-brand">3 phases</span>
        </div>
        <ul className="mt-6 space-y-3">
          {PHASES.map((p, i) => (
            <li key={p.name} className="rounded-[14px] bg-alt p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-white text-xs font-medium shadow-soft">{p.tag.split(' ')[0]}</span>
                  <p className="text-base font-medium">{p.name}</p>
                </div>
                <p className="text-[15px] font-semibold text-body">{p.sem} sem</p>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
                <motion.div
                  className="h-full rounded-full bg-sky"
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: `${(p.sem / 5) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                />
              </div>
              <p className="mt-2 text-sm text-body">{p.subjects}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between gap-4 rounded-[14px] border-2 border-lime bg-lime/15 p-4">
          <div>
            <p className="text-sm text-body">Internship</p>
            <p className="text-base font-semibold leading-snug">1 year for Indian students (NMC)</p>
          </div>
          <span className="shrink-0 rounded-full bg-lime px-3 py-1 text-xs font-medium text-ink">+1 yr</span>
        </div>
      </FramedVisual>
    </div>
  )
}
