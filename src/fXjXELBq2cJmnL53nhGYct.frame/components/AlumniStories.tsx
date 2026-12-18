import React, { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { LINKS } from '../../shared/amc/site'
import { Container, EASE } from '../../shared/amc/ui'

/**
 * Three matching cards. Quotes are short excerpts of each graduate's own words;
 * the highlighted phrase is theirs too. [where now] waits on the college.
 */
import { ALUMNI } from '../../shared/amc/alumni'

const initials = (name: string) => name.replace(/^Dr\.\s*/, '').split(/\s+/).map((p) => p[0]).slice(0, 2).join('')

export function AlumniStories() {
  const reduce = !!useReducedMotion()
  const stage = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'start 15%'] })
  const inset = useTransform(scrollYProgress, [0, 1], [5, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0])
  const clip = useTransform([inset, radius], ([v, r]) => `inset(0 ${v}% round ${r}px)`)
  const [slide, setSlide] = useState(0)
  const track = useRef<HTMLUListElement>(null)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const w = el.firstElementChild?.getBoundingClientRect().width ?? 1
    setSlide(Math.round(el.scrollLeft / (w + 16)))
  }

  return (
    <section ref={stage} id="alumni" aria-labelledby="alumni-title" className="relative isolate scroll-mt-24 overflow-hidden py-16 text-white lg:py-24">
      <motion.div aria-hidden style={reduce ? undefined : { clipPath: clip }} className="absolute inset-0 -z-10 bg-[#0B1238]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[560px] rounded-full bg-[#1C74EC]/30 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 -z-10 size-[520px] rounded-full bg-[#27B6F7]/15 blur-[120px]" />

      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="font-serif text-lg italic text-white/70">[ Alumni Speak ]</p>
            <h2 id="alumni-title" className="mt-3 max-w-xl text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Where our alumni <em className="bg-gradient-to-r from-white to-[#8FD3FF] bg-clip-text pr-[0.06em] font-serif font-medium italic text-transparent">are now</em>
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/70">In their own words: graduates now practising in India and around the world.</p>
        </motion.div>

        <ul
          ref={track}
          onScroll={onScroll}
          className="-mx-6 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {ALUMNI.map((a, i) => (
            <motion.li
              key={a.name}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              className="w-[86%] shrink-0 snap-center sm:w-[60%] lg:w-auto"
            >
              <Card a={a} i={i} reduce={reduce} />
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 lg:hidden" aria-hidden>
            {ALUMNI.map((a, i) => (
              <span key={a.name} className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`} />
            ))}
          </div>
          <a href={LINKS.alumni} target="_blank" rel="noreferrer" className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-white">
            Visit the alumni portal
            <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}

/** Glass card with a light that follows the cursor and a marker that sweeps under the key phrase. */
function Card({ a, i, reduce }: { a: (typeof ALUMNI)[number]; i: number; reduce: boolean }) {
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const glow = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, rgba(39,182,247,0.18), transparent 70%)`
  const move = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <figure
      onMouseMove={move}
      onMouseLeave={() => { mx.set(-200); my.set(-200) }}
      className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-white/25 sm:p-8"
    >
      {!reduce && <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />}
      <span aria-hidden className="pointer-events-none absolute -right-3 -top-10 font-serif text-[180px] leading-none text-white/[0.06]">”</span>

      <span className="relative font-mono text-xs tracking-[0.2em] text-[#8FD3FF]/70">0{i + 1}</span>

      <blockquote className="relative mt-6 text-[21px] font-medium leading-[1.4] tracking-[-0.01em] text-white/90 sm:text-[22px]">
        “{a.before}
        <span className="relative whitespace-normal">
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 + i * 0.12 }}
            className="absolute inset-x-[-0.1em] bottom-[0.05em] top-[0.55em] -z-0 origin-left rounded-[0.15em] bg-[#1C74EC]/55"
          />
          <span className="relative text-white">{a.mark}</span>
        </span>
        {a.after}”
      </blockquote>

      <figcaption className="relative mt-auto flex items-center gap-4 border-t border-white/10 pt-6">
        <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-sm font-bold text-white shadow-[0_0_0_4px_rgba(255,255,255,0.06)]">
          {initials(a.name)}
        </span>
        <span className="min-w-0">
          <span className="block text-base font-semibold text-white">{a.name}</span>
          <span className="block text-sm text-white/55">{a.batch} · [where now]</span>
        </span>
      </figcaption>
    </figure>
  )
}
