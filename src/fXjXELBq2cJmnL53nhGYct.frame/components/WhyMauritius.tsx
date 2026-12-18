import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Home, Languages, MapPin, Plane, ShieldCheck } from 'lucide-react'
import { IMG } from '../../shared/amc/site'
import { Container, EASE, Photo, SectionLabel } from '../../shared/amc/ui'
import { H2 } from './Heading'

const POINTS = [
  { icon: ShieldCheck, title: 'Safe & stable', desc: 'Peaceful, well-governed.' },
  { icon: Languages, title: 'English-medium', desc: 'Taught in English.' },
  { icon: Plane, title: 'Close to India', desc: 'Direct flights.' },
  { icon: Home, title: 'Feels familiar', desc: 'Indian-origin community.' },
]

const RING = 'SAFE & STABLE · ENGLISH-MEDIUM · CLOSE TO INDIA · FEELS FAMILIAR · '

/** Answers the parent's first question: why Mauritius at all? */
export function WhyMauritius() {
  const reduce = !!useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yTall = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const yA = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const yB = useTransform(scrollYProgress, [0, 1], ['-4%', '10%'])
  const rise = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.8, ease: EASE, delay: i * 0.07 },
  })

  return (
    <section ref={ref} id="why-mauritius" aria-labelledby="why-mauritius-title" className="relative scroll-mt-24 overflow-hidden bg-white py-16 lg:py-24">
      {/* Ocean-coloured wash behind the mosaic */}
      <div aria-hidden className="pointer-events-none absolute right-[-12%] top-1/2 size-[720px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#D6F0FF_0%,#EEF7FF_45%,transparent_70%)]" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <motion.div {...rise(0)}>
              <SectionLabel>Why Mauritius</SectionLabel>
              <H2 id="why-mauritius-title" className="mt-3 lg:text-[52px]">
                Safe, English-speaking and{' '}
                <em className="bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] bg-clip-text pr-[0.06em] text-transparent">close to home</em>
              </H2>
            </motion.div>

            {/* One panel split by hairlines, rather than four separate boxes */}
            <motion.ul {...rise(1)} className="mt-10 grid grid-cols-2 overflow-hidden rounded-[26px] border border-line bg-white/80 shadow-soft backdrop-blur">
              {POINTS.map((p, i) => (
                <li
                  key={p.title}
                  className={`group relative p-5 transition-colors duration-300 hover:bg-[#F2F8FF] sm:p-7 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line' : ''}`}
                >
                  <span className="absolute right-5 top-5 font-mono text-[11px] tracking-[0.2em] text-muted sm:right-6 sm:top-6">0{i + 1}</span>
                  <span className="btn-glass flex size-11 items-center justify-center rounded-2xl transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 sm:size-12">
                    <p.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold leading-snug tracking-[-0.01em] sm:mt-6 sm:text-xl">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body sm:text-[15px]">{p.desc}</p>
                  <span aria-hidden className="absolute inset-x-5 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] transition-transform duration-500 ease-out group-hover:scale-x-100 sm:inset-x-7" />
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Mosaic: each tile drifts at its own pace; a turning badge pins the composition */}
          <motion.div {...rise(2)} className="relative">
            <div className="grid h-[400px] grid-cols-[1.35fr_1fr] grid-rows-2 gap-3 sm:h-[520px] sm:gap-4 lg:h-[580px]">
              <figure className="group relative row-span-2 overflow-hidden rounded-[28px] shadow-soft">
                <motion.div style={reduce ? undefined : { y: yTall }} className="absolute -inset-y-[7%] inset-x-0">
                  <Photo src={IMG.beach} alt="The Mauritius coastline" className="size-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
                </motion.div>
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1238]/45 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/85 px-3.5 py-1.5 text-[13px] font-semibold text-ink backdrop-blur sm:bottom-5 sm:left-5">
                  <MapPin className="size-3.5 text-brand" strokeWidth={2.2} /> Mauritius
                </figcaption>
              </figure>
              <figure className="group relative overflow-hidden rounded-[28px] shadow-soft">
                <motion.div style={reduce ? undefined : { y: yA }} className="absolute -inset-y-[10%] inset-x-0">
                  <Photo src={IMG.activity(1)} alt="Students playing cricket outdoors" className="size-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                </motion.div>
              </figure>
              <figure className="group relative overflow-hidden rounded-[28px] shadow-soft">
                <motion.div style={reduce ? undefined : { y: yB }} className="absolute -inset-y-[10%] inset-x-0">
                  <Photo src={IMG.activity(13)} alt="Students out in Mauritius" className="size-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                </motion.div>
              </figure>
            </div>

            {/* Turning badge where the tiles meet */}
            <div aria-hidden className="absolute left-[57.4%] top-1/2 z-10 size-[112px] -translate-x-1/2 -translate-y-1/2 sm:size-[136px]">
              <div className="absolute inset-0 rounded-full bg-white shadow-float" />
              <motion.svg
                viewBox="0 0 120 120"
                className="absolute inset-0 size-full"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              >
                <defs><path id="why-mu-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
                <text className="fill-ink text-[8.6px] font-semibold tracking-[0.16em]"><textPath href="#why-mu-ring">{RING}</textPath></text>
              </motion.svg>
              <span className="btn-glass absolute inset-[30%] flex items-center justify-center rounded-full">
                <Plane className="size-5 sm:size-6" strokeWidth={1.75} />
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
