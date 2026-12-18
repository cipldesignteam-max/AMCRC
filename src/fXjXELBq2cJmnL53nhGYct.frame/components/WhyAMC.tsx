import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ClipboardCheck, HeartHandshake, Stethoscope, Users } from 'lucide-react'
import { IMG } from '../../shared/amc/site'
import { Container, CountUp, EASE, Photo, SectionLabel } from '../../shared/amc/ui'
import { H2 } from './Heading'

/** Outcome figures. [X] values are placeholders until the college supplies them. */
const FIGURES: { value: React.ReactNode; label: string }[] = [
  { value: '2012', label: 'Authorised by TEC' },
  { value: <CountUp to={5} />, label: 'Government hospitals' },
  { value: '[X]+', label: 'Doctors graduated' },
  { value: '[X]%', label: 'FMGE first-attempt pass' },
]

const STRENGTHS = [
  { icon: Stethoscope, title: 'Clinical decision-making from the start', desc: 'Mentorship and hospital time build judgement early.', img: IMG.activity(14), alt: 'Students in white coats examining a patient' },
  { icon: Users, title: 'Small classes, big difference', desc: 'More personal attention in lectures and labs.', img: IMG.campus(15), alt: 'A small class of AMC students in white coats' },
  { icon: HeartHandshake, title: 'Faculty on first-name terms', desc: 'Low student-to-faculty ratio.', img: IMG.campus(14), alt: 'AMC faculty in the anatomy laboratory' },
  { icon: ClipboardCheck, title: 'Exam prep that goes further', desc: 'End-of-term programme with individual tutors.', img: IMG.campus(7), alt: 'A lecture room at the Montagne Blanche campus' },
]

const CYCLE_S = 6

export function WhyAMC() {
  const reduce = !!useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = () => setActive((a) => (a + 1) % STRENGTHS.length)
  const s = STRENGTHS[active]

  return (
    <section id="why-amc" aria-labelledby="why-amc-title" className="relative scroll-mt-24 overflow-hidden bg-[#0B1238] py-16 text-white lg:py-24">
      {/* Atmosphere: soft glows and a faint grid that fades out */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 size-[560px] rounded-full bg-[#1C74EC]/25 blur-[120px]" />
        <div className="absolute -bottom-48 right-[-10%] size-[620px] rounded-full bg-[#27B6F7]/15 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      </div>

      <Container className="relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <SectionLabel light>Why AMC</SectionLabel>
          <H2 id="why-amc-title" light className="mt-3 max-w-[720px] lg:text-[56px]">
            Why students choose <em className="bg-gradient-to-r from-white to-[#8FD3FF] bg-clip-text pr-[0.06em] text-transparent">Anna Medical College</em>
          </H2>
        </motion.div>

        {/* Figures: open columns divided by hairlines, a line draws across on entry */}
        <div className="relative mt-14 lg:mt-20">
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, ease: EASE }}
            className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#27B6F7] via-white/30 to-transparent"
          />
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {FIGURES.map((f, i) => (
              <motion.div
                key={f.label}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.08 }}
                className={`group relative pb-8 pt-7 lg:pb-0 lg:pt-10 ${i % 2 === 1 ? 'border-l border-white/10 pl-5' : 'pr-5'} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''}`}
              >
                <span className="font-mono text-xs tracking-[0.2em] text-[#8FD3FF]/70">0{i + 1}</span>
                <dt className="sr-only">{f.label}</dt>
                <dd className="mt-3 bg-gradient-to-b from-white to-white/55 bg-clip-text text-[clamp(48px,6.4vw,92px)] font-medium leading-[0.95] tracking-[-0.05em] text-transparent">
                  {f.value}
                </dd>
                <dd className="mt-3 text-sm text-white/60 sm:text-[15px]">{f.label}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* Strengths showcase: list drives the photo; auto-advances unless hovered or reduced motion */}
        <div
          className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <ol className="order-2 lg:order-1">
            {STRENGTHS.map((it, i) => {
              const on = i === active
              return (
                <li
                  key={it.title}
                  onClick={() => setActive(i)}
                  className={`group relative cursor-pointer border-t border-white/10 py-6 transition-colors duration-300 last:border-b ${on ? '' : 'hover:bg-white/[0.02]'}`}
                >
                  {/* progress along the top edge of the active item */}
                  {on && (
                    <span aria-hidden className="absolute inset-x-0 -top-px h-px overflow-hidden">
                      <span
                        key={active}
                        onAnimationEnd={next}
                        className="block h-full origin-left bg-gradient-to-r from-[#27B6F7] to-white"
                        style={reduce ? { transform: 'scaleX(1)' } : { animation: `why-amc-progress ${CYCLE_S}s linear forwards`, animationPlayState: paused ? 'paused' : 'running' }}
                      />
                    </span>
                  )}
                  <div className="flex items-start gap-5">
                    <span className={`mt-1 font-mono text-sm tracking-[0.15em] transition-colors duration-300 ${on ? 'text-[#8FD3FF]' : 'text-white/35'}`}>0{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={on}
                          onClick={() => setActive(i)}
                          className={`text-left text-[19px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-[22px] ${on ? 'text-white' : 'text-white/55 group-hover:text-white/85'}`}
                        >
                          {it.title}
                        </button>
                      </h3>
                      <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <p className="overflow-hidden pt-2 text-[15px] leading-relaxed text-white/65 sm:text-base">{it.desc}</p>
                      </div>
                    </div>
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${on ? 'border-transparent bg-white text-[#0B1238]' : 'border-white/15 text-white/50 group-hover:border-white/40'}`}>
                      <it.icon className="size-[18px]" strokeWidth={1.75} />
                    </span>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="relative order-1 h-[280px] overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10 sm:h-[400px] lg:order-2 lg:h-auto lg:min-h-[460px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-0"
              >
                <Photo src={s.img} alt={s.alt} className="size-full" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/85 via-[#0B1238]/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="max-w-[340px] text-lg font-medium leading-snug sm:text-2xl"
                >
                  {s.title}
                </motion.p>
              </AnimatePresence>
              <span className="shrink-0 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs tracking-[0.15em] backdrop-blur">
                0{active + 1} / 0{STRENGTHS.length}
              </span>
            </div>
          </div>
        </div>
      </Container>
      <style>{'@keyframes why-amc-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}'}</style>
    </section>
  )
}
