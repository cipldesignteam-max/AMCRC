import React, { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { IMG, SINGLE_PAGE, type Navigate } from '../../shared/amc/site'
import { MixedHeading, Photo, SectionLabel } from '../../shared/amc/ui'

const STOPS = [
  { src: IMG.campus(1), tag: 'College', title: 'The campus at Montagne Blanche' },
  { src: IMG.campus(2), tag: 'Laboratory', title: 'Pre-clinical laboratories' },
  { src: IMG.campus(4), tag: 'Classroom', title: 'Small lectures, more personal attention' },
  { src: IMG.campus(13), tag: 'Laboratory', title: 'Laboratory sessions' },
  { src: IMG.campus(22), tag: 'Auditorium', title: 'The auditorium' },
  { src: IMG.hospital(1), tag: 'Clinical', title: 'Clinical training at SAJ Flacq Hospital' },
]

/** One photo stop; its image drifts against the track for depth. */
function Stop({ s, i, progress }: { s: (typeof STOPS)[number]; i: number; progress: MotionValue<number> }) {
  const shift = useTransform(progress, [0, 1], ['8%', '-8%'])
  return (
    <figure className={`group relative h-[62svh] shrink-0 overflow-hidden rounded-[28px] ${i % 2 ? 'w-[min(46vw,620px)] self-end' : 'w-[min(38vw,520px)] self-start'}`}>
      <motion.div style={{ x: shift }} className="absolute -inset-x-[10%] inset-y-0">
        <Photo src={s.src} alt={s.title} className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1446]/75 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
        <span>
          <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-white/75">{s.tag}</span>
          <span className="mt-1 block text-2xl font-semibold leading-tight tracking-[-0.01em]">{s.title}</span>
        </span>
        <span className="text-sm tabular-nums text-white/70">{String(i + 1).padStart(2, '0')}</span>
      </figcaption>
    </figure>
  )
}

/**
 * Pinned horizontal walk through the campus: the section sticks while vertical
 * scrolling slides the photo track sideways. Phones get a swipeable row instead.
 */
export function CampusJourney({ go }: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const t = track.current
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, (v) => -v * distance)
  const bar = useTransform(smooth, [0, 1], [0, 1])

  const intro = (
    <div className="flex w-[min(80vw,420px)] shrink-0 flex-col justify-center pr-4">
      <SectionLabel>Campus Life</SectionLabel>
      <MixedHeading text="A Walk Through *the Campus*" className="mt-3" />
      <p className="mt-4 max-w-sm text-body">From pre-clinical labs in Montagne Blanche to the wards at Flacq.</p>
      {!SINGLE_PAGE && (
      <button onClick={() => go('campus')} className="group mt-7 inline-flex min-h-11 w-fit items-center gap-2 text-base font-semibold text-ink">
        Explore the campus
        <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
      </button>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop: pinned horizontal scroll */}
      <section ref={section} className="relative hidden bg-alt lg:block" style={{ height: reduce ? 'auto' : `calc(100svh + ${distance}px)` }}>
        <div className={`${reduce ? '' : 'sticky top-0 h-[100svh]'} flex flex-col justify-center overflow-hidden`}>
          <motion.div
            ref={track}
            style={reduce ? undefined : { x }}
            className={`flex h-[78svh] w-max items-stretch gap-8 pl-[max(24px,calc((100vw-1200px)/2+24px))] pr-[8vw] ${reduce ? 'overflow-x-auto' : ''}`}
          >
            {intro}
            {STOPS.map((s, i) => <Stop key={s.title} s={s} i={i} progress={smooth} />)}
          </motion.div>
          {!reduce && (
            <div className="mx-auto mt-6 h-[3px] w-[min(1152px,calc(100vw-48px))] overflow-hidden rounded-full bg-line">
              <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-[#1C74EC] to-[#27B6F7]" />
            </div>
          )}
        </div>
      </section>

      {/* Phones and tablets: swipe */}
      <section className="bg-alt py-16 lg:hidden">
        <div className="px-6">{intro}</div>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none]">
          {STOPS.map((s, i) => (
            <figure key={s.title} className="relative h-[60svh] max-h-[460px] w-[80vw] max-w-[360px] shrink-0 snap-center overflow-hidden rounded-[24px]">
              <Photo src={s.src} alt={s.title} className="size-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1446]/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-white/75">{s.tag}</span>
                <span className="mt-1 block text-xl font-semibold leading-tight">{s.title}</span>
                <span className="mt-2 block text-sm tabular-nums text-white/70">{String(i + 1).padStart(2, '0')} / {String(STOPS.length).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
