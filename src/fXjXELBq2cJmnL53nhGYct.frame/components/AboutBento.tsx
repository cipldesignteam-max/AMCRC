import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { type Navigate } from '../../shared/amc/site'
import { Container, MixedHeading, Photo, Reveal, SectionLabel } from '../../shared/amc/ui'

const ORIGINS = ['India', 'South Africa', 'Sri Lanka', 'the Maldives', 'Kenya', 'the UK', 'North America']

/** Who we are: one clear paragraph beside one strong photo. */
export function AboutBento(_: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const photo = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: photo, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionLabel>About us</SectionLabel>
            <MixedHeading text="Preparing *practice-ready doctors* in Mauritius since 2012" className="mt-3" />
            <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-body">
              Authorised by the Tertiary Education Commission, Anna Medical College trains future doctors through small-group
              teaching and real clinical exposure, from pre-clinical labs in Montagne Blanche to the wards at Flacq.
            </p>

            <div className="mt-10 border-t border-line pt-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-body">Our students come from</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {ORIGINS.map((o) => (
                  <li key={o} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink">{o}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div ref={photo} className="relative min-h-[360px] overflow-hidden rounded-[28px] shadow-soft sm:min-h-[460px] lg:min-h-[540px]">
              <motion.div style={reduce ? undefined : { y: photoY }} className="absolute -inset-y-[8%] inset-x-0">
                <Photo src="/photos/amc-graduation.jpg" alt="AMC graduates in gowns celebrating with their degree scrolls" className="size-full object-[55%_60%]" />
              </motion.div>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/50 to-transparent" />
              <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-ink shadow-soft">
                <GraduationCap className="size-4 text-brand" strokeWidth={2} /> Graduation day at AMC
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
