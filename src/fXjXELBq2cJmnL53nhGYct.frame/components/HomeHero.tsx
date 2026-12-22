import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Check, Pause, Phone, Play } from 'lucide-react'
import { CONTACT, IMG, scrollToSection, type Navigate } from '../../shared/amc/site'
import { EASE, GRAD_LIGHT } from '../../shared/amc/ui'

const VIDEO = '/videos/amc-hero.mp4'

const CREDENTIALS = ['Since 2012', 'WHO World Directory', 'TEC authorised', 'FMGE / NExT · USMLE eligible']

/**
 * Full-screen campus film with the message and both calls to action set
 * along the bottom edge, so the scene stays visible above them.
 */
export function HomeHero({ go }: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(!reduce)

  useEffect(() => {
    const v = video.current
    if (v && reduce) { v.pause(); setPlaying(false) }
  }, [reduce])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) { void v.play(); setPlaying(true) } else { v.pause(); setPlaying(false) }
  }

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay },
  })

  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`

  return (
    <section className="relative flex min-h-[calc(100svh-var(--bulletin-h,0px))] flex-col overflow-hidden bg-ink text-white">
      {/* Film */}
      <img src={IMG.campus(1)} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
      <video
        ref={video}
        src={VIDEO}
        poster={IMG.campus(1)}
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        onCanPlay={() => setReady(true)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Pause / play */}
      <div className="pointer-events-none absolute inset-x-0 top-[84px] z-20 sm:top-[96px] mx-auto flex max-w-[1200px] justify-end px-4 sm:px-6">
        <button
          onClick={toggle}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/30 bg-white/85 text-ink backdrop-blur transition-colors duration-150 hover:bg-white"
        >
          {playing ? <Pause className="size-3 fill-current" /> : <Play className="ml-0.5 size-3 fill-current" />}
        </button>
      </div>

      {/* Message, anchored to the bottom of the film */}
      <div className="relative z-10 mt-auto w-full pt-[136px] sm:pt-[150px]">
      {/* Shade only behind the type, starting 240px above it */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[240px] bottom-0 mt-[136px] bg-gradient-to-t from-ink/85 via-ink/50 to-transparent sm:mt-[150px]" />
      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-7 sm:px-6 sm:pb-24">
        <div className="max-w-[760px]">
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1.5 pl-2.5 pr-4 text-[13px] font-semibold text-white/90 backdrop-blur sm:text-sm">
            <span className="relative flex size-2.5 items-center justify-center">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#27B6F7] opacity-60 motion-reduce:animate-none" />
              <span className="relative size-2 rounded-full bg-[#27B6F7]" />
            </span>
            July [YEAR] intake · applications close end of June
          </motion.p>

          <motion.h1 {...rise(0.08)} className="mt-5 text-[clamp(32px,8.4vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance sm:text-[clamp(40px,5.4vw,68px)]">
            Missed a government MBBS seat?{' '}
            <em className={GRAD_LIGHT}>Become a doctor in Mauritius.</em>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-white/80 sm:mt-5 sm:text-lg [@media(max-height:740px)]:hidden sm:[@media(max-height:740px)]:block">
            English-medium MBBS with an NMC-aligned internship, small classes and clinical training in 5 government hospitals.
          </motion.p>

          {/* Credentials, as one row of pills above the buttons (wraps on phones) */}
          <motion.ul {...rise(0.24)} aria-label="Credentials" className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
            {CREDENTIALS.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 py-1.5 pl-2.5 pr-3 text-[12px] font-medium text-white/90 backdrop-blur sm:pl-3 sm:pr-3.5 sm:text-[13px]">
                <Check className="size-3.5 shrink-0 text-[#27B6F7]" strokeWidth={2.6} /> {c}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.32)} className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
            <a href="/eligibility"
              className="btn-glass inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-5 text-[14px] max-[359px]:px-4 max-[359px]:text-[13px] sm:px-6 sm:text-[15px] font-semibold transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </a>
            {/* Phones: call. Wider screens: jump to the curriculum. */}
            <a
              href="#curriculum"
              onClick={(e) => { e.preventDefault(); scrollToSection('curriculum') }}
              className="hidden min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur transition-[background-color,transform] duration-150 ease-out hover:bg-white/20 active:scale-[0.97] md:inline-flex"
            >
              <BookOpen className="size-4" strokeWidth={2} /> See Curriculum
            </a>
            <a
              href={tel}
              className="inline-flex md:hidden min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-5 text-[14px] max-[359px]:px-4 max-[359px]:text-[13px] sm:px-6 sm:text-[15px] font-semibold text-white backdrop-blur transition-[background-color,transform] duration-150 ease-out hover:bg-white/20 active:scale-[0.97]"
            >
              <Phone className="size-4 max-[359px]:hidden" strokeWidth={2} /> Speak to a Counsellor
            </a>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  )
}
