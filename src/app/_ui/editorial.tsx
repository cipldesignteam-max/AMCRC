'use client'
/**
 * Building blocks shared by the inner pages (About, Academics, Admissions, Students, Contact).
 * Visual language: an inset rounded photo hero with floating white fact cards, light large
 * headlines, pill labels and buttons, and "dashboard" widgets: white cards with an icon tile,
 * a title and quiet data graphics, plus one bright blue feature card.
 */
import React, { useEffect, useId, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { SitePage } from '../../shared/amc/SiteShell'
import { Container, EASE, Photo, ScrollProgress } from '../../shared/amc/ui'
import { SECTION_OF, type Route } from '../../shared/amc/site'

export const BLUE_EM = 'text-ink/35'
/** Emphasised words: same light weight, coloured, never italic. */
export const SERIF = '[&_em]:not-italic [&_em]:font-[inherit] [&_em]:tracking-[inherit]'

export type Chapter = { id: string; n: string; label: string }

/** Links to other routes (eligibility, hospitals …) open the matching home section. */
export function goRoute(r: Route) {
  const id = SECTION_OF[r]
  window.location.assign(id ? `/#${id}` : '/')
}

/** Every inner page: shell with the floating header, assistant and progress bar. */
export function InnerPage({ route, children }: { route: Route; children: React.ReactNode }) {
  return (
    <SitePage route={route} onNavigate={goRoute} assistant>
      <ScrollProgress />
      <div className="bg-alt">{children}</div>
    </SitePage>
  )
}

export function scrollToChapter(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: reduce ? 'auto' : 'smooth' })
}

export function Rise({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Small pill label above a heading: "01 · Mission & Vision". */
export function Eyebrow({ children, light = false }: { n?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-body'}`}>
      <span className="size-1.5 rounded-full bg-[#1C74EC]" />{children}
    </span>
  )
}

export function Heading({ children, id, light = false, className = '' }: { children: React.ReactNode; id?: string; light?: boolean; className?: string }) {
  return (
    <h2 id={id} className={`text-[32px] font-medium leading-[1.06] tracking-[-0.035em] text-balance sm:text-[40px] lg:text-[52px] ${SERIF} ${light ? 'text-white' : 'text-ink'} ${className}`}>
      {children}
    </h2>
  )
}

/** Small caption above a list or block. */
export function Kicker({ children, light = false, className = '' }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return <p className={`text-[13px] font-medium ${light ? 'text-white/55' : 'text-body'} ${className}`}>{children}</p>
}

/** The navy atmosphere behind dark sections. */
export function DarkBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-40 -top-40 size-[560px] rounded-full bg-[#1C74EC]/25 blur-[120px]" />
      <div className="absolute -bottom-48 right-[-10%] size-[620px] rounded-full bg-[#27B6F7]/15 blur-[140px]" />
    </div>
  )
}

/** Inset, rounded photo hero: breadcrumb pill, light headline, pill buttons and floating fact cards. */
export function PageHero({
  crumb, line1, line2, image, facts, actions, tall = true,
}: {
  crumb: string; line1: React.ReactNode; line2: React.ReactNode; image: string
  facts: [string, string][]; actions?: React.ReactNode; next?: { label: string; id: string }; tall?: boolean
}) {
  const reduce = !!useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 90])
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: d },
  })
  return (
    <section aria-labelledby="page-title" className="px-2 pt-2 sm:px-4 sm:pt-3">
      <div className={`relative flex flex-col justify-end overflow-hidden rounded-[28px] bg-[#0B1238] pt-[112px] text-white sm:rounded-[40px] ${tall ? 'min-h-[520px] lg:min-h-[600px]' : 'min-h-[480px] lg:min-h-[540px]'}`}>
        <motion.div aria-hidden style={{ y }} className="absolute inset-[-6%_0_-6%_0]">
          <Photo src={image} alt="" className="size-full" />
        </motion.div>
        {/* Soft navy wash: strongest behind the words, the photo stays readable on the right */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0B1238]/85 via-[#0B1238]/45 to-[#0B1238]/10" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0B1238]/90 to-transparent" />

        <Container className="relative pb-8 sm:pb-10">
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/70 ring-1 ring-white/15 backdrop-blur-md">
            <a href="/" className="hover:text-white">Home</a><span aria-hidden className="text-white/35">/</span><span className="text-white">{crumb}</span>
          </motion.nav>
          <h1 id="page-title" className={`mt-5 max-w-[900px] text-[42px] font-medium leading-[1.02] tracking-[-0.045em] sm:text-[56px] lg:text-[72px] ${SERIF} [&_em]:text-[#8FD3FF]`}>
            <motion.span {...rise(0.08)} className="block">{line1}</motion.span>
            <motion.span {...rise(0.18)} className="block">{line2}</motion.span>
          </h1>
          {actions && <motion.div {...rise(0.28)} className="mt-8 flex flex-wrap gap-3">{actions}</motion.div>}

          {/* Key facts sit inside the photo; the chapter bar lives below this card */}
          <motion.dl
            {...rise(0.38)}
            className="-mx-1 mt-10 flex snap-x overflow-x-auto rounded-[24px] bg-[#070E2B]/80 ring-1 ring-white/20 backdrop-blur-xl [scrollbar-width:none] sm:mx-0 lg:mt-12 lg:grid lg:overflow-visible"
            style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, 1fr))` }}
          >
            {facts.map(([k, v], i) => (
              <div key={k} className={`w-[250px] shrink-0 snap-start px-5 py-5 sm:px-6 sm:py-6 lg:w-auto ${i ? 'border-l border-white/15' : ''}`}>
                <dt className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8FD3FF]"><span className="size-1.5 rounded-full bg-[#8FD3FF]" />{k}</dt>
                <dd className="mt-2.5 text-[16px] font-medium leading-snug text-white sm:text-[17px]">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </Container>
      </div>
    </section>
  )
}

/** Hero buttons: a solid white pill and an outlined ghost pill. */
export function HeroButton({ children, onClick, href, ghost = false }: { children: React.ReactNode; onClick?: () => void; href?: string; ghost?: boolean }) {
  const cls = ghost
    ? 'inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-6 text-[15px] font-medium text-white ring-1 ring-white/25 backdrop-blur-md transition-colors duration-150 hover:bg-white/20'
    : 'inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-[#E8F3FF]'
  const inner = <>{children}<ArrowRight className="size-4" strokeWidth={2} /></>
  return href ? <a href={href} className={cls}>{inner}</a> : <button onClick={onClick} className={cls}>{inner}</button>
}

/** Sticky, numbered "on this page" bar that highlights the chapter being read. */
export function ChapterBar({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState<string | null>(null)
  const [stuck, setStuck] = useState(false)
  const bar = React.useRef<HTMLElement>(null)
  const shell = React.useRef<HTMLDivElement>(null)
  // On phones the bar scrolls sideways: keep the active chapter in view.
  useEffect(() => {
    const nav = bar.current
    const pill = nav?.querySelector<HTMLElement>('[aria-current]')
    if (nav && pill) nav.scrollTo({ left: pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])
  useEffect(() => {
    // The active chapter is the last one whose top has passed 40% of the screen.
    const onScroll = () => {
      let current: string | null = null
      for (const c of chapters) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = c.id
      }
      setActive(current)
      const top = shell.current?.getBoundingClientRect().top
      setStuck(top !== undefined && top <= 85)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [chapters])
  return (
    <>
    {/* Once stuck, a frosted band behind the site navigation and this bar hides the page scrolling under them. */}
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-x-0 top-0 z-30 h-[156px] bg-[#F5F7FB]/80 backdrop-blur-xl transition-opacity duration-300 [mask-image:linear-gradient(to_bottom,black_75%,transparent)] ${stuck ? 'opacity-100' : 'opacity-0'}`}
    />
    {/* Sticks 12px under the floating site navigation (which rests 12px from the top, 60px tall). */}
    <div ref={shell} className="pointer-events-none sticky top-[84px] z-40 mt-6 px-3 sm:px-6">
      <div>
        <nav ref={bar} aria-label="On this page" className="pointer-events-auto mx-auto w-fit max-w-full overflow-x-auto rounded-full bg-white p-1.5 shadow-float ring-1 ring-line [scrollbar-width:none]">
          <ul className="flex">
            {chapters.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={active === c.id ? 'true' : undefined}
                  onClick={(e) => { e.preventDefault(); scrollToChapter(c.id) }}
                  className={`flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-200 ${active === c.id ? 'bg-[#1C74EC] text-white' : 'text-body hover:text-ink'}`}
                >
                  <span className={`text-[12px] ${active === c.id ? 'text-white/70' : 'text-[#1C74EC]'}`}>{c.n}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
    </>
  )
}

/* ---------------------------------------------------------------- dashboard widgets */

/** Centred section opening: pill label and a large light headline. */
export function CenterHead({ label, children, id, sub }: { label: string; children: React.ReactNode; id?: string; sub?: React.ReactNode }) {
  return (
    <Rise className="mx-auto max-w-[880px] text-center">
      <Eyebrow>{label}</Eyebrow>
      <Heading id={id} className="mt-6">{children}</Heading>
      {sub && <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-relaxed text-body">{sub}</p>}
    </Rise>
  )
}

/** White widget card with an icon tile, a title and an optional right-hand value. */
export function Widget({
  icon: Icon, title, aside, children, className = '', delay = 0,
}: {
  icon?: React.ElementType; title: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode; className?: string; delay?: number
}) {
  return (
    <Rise delay={delay} className={className}>
      <div className="flex h-full flex-col rounded-[26px] bg-white p-6 ring-1 ring-black/[0.04] sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-3 text-[17px] font-medium text-ink">
            {Icon && <span className="flex size-10 items-center justify-center rounded-xl bg-alt text-[#1C74EC] ring-1 ring-line"><Icon className="size-[18px]" strokeWidth={1.7} /></span>}
            {title}
          </p>
          {aside ?? <span aria-hidden className="text-lg leading-none tracking-[0.1em] text-body/60">···</span>}
        </div>
        <div className="mt-6 flex flex-1 flex-col">{children}</div>
      </div>
    </Rise>
  )
}

/** Light figure used inside widgets. */
export function Figure({ children, unit, className = '' }: { children: React.ReactNode; unit?: React.ReactNode; className?: string }) {
  return (
    <p className={`leading-none text-ink ${className}`}>
      <span className="text-[52px] font-medium tracking-[-0.045em] sm:text-[60px]">{children}</span>
      {unit && <span className="ml-1.5 text-[15px] text-[#1C74EC]">{unit}</span>}
    </p>
  )
}

/** A row of thin bars, the first `on` of them filled: a quiet meter. */
export function BarMeter({ total, on, className = '' }: { total: number; on: number; className?: string }) {
  const reduce = !!useReducedMotion()
  return (
    <div aria-hidden className={className}><div className="flex h-14 items-end gap-[3px]">
      {Array.from({ length: 40 }, (_, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { scaleY: 0.2, opacity: 0.4 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: i * 0.012 }}
          className={`h-full flex-1 origin-bottom rounded-full ${i < Math.round((on / total) * 40) ? 'bg-[#1C74EC]' : 'bg-alt'}`}
        />
      ))}
    </div></div>
  )
}

/** Abstract glass ribbon drawn in SVG, for the blue feature card. */
export function GlassArt({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 320 320" aria-hidden className={className}>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#BFE3FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8FD3FF" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <filter id={`${id}g`}><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <g transform="rotate(-32 160 160)">
        <rect x="70" y="30" width="150" height="260" rx="75" fill="none" stroke={`url(#${id}a)`} strokeWidth="34" opacity="0.5" filter={`url(#${id}g)`} />
        <rect x="70" y="30" width="150" height="260" rx="75" fill="none" stroke={`url(#${id}a)`} strokeWidth="22" opacity="0.55" />
        <rect x="70" y="30" width="150" height="260" rx="75" fill="none" stroke={`url(#${id}b)`} strokeWidth="3" />
      </g>
      <g transform="rotate(28 190 190)">
        <rect x="120" y="90" width="120" height="200" rx="60" fill="none" stroke={`url(#${id}a)`} strokeWidth="18" opacity="0.45" />
        <rect x="120" y="90" width="120" height="200" rx="60" fill="none" stroke={`url(#${id}b)`} strokeWidth="2.5" />
      </g>
    </svg>
  )
}

/** The bright blue feature card with the glass art and a white pill button. */
export function BlueCard({
  kicker, title, text, cta, onClick, href, className = '', delay = 0,
}: {
  kicker?: string; title: React.ReactNode; text?: React.ReactNode; cta: string; onClick?: () => void; href?: string; className?: string; delay?: number
}) {
  const btn = 'mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-[#E8F3FF]'
  return (
    <Rise delay={delay} className={className}>
      <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[26px] bg-gradient-to-br from-[#1C74EC] via-[#2563EB] to-[#1E40AF] p-7 text-white">
        <GlassArt className="pointer-events-none absolute -bottom-16 -right-16 size-[300px] sm:size-[340px]" />
        <div className="relative flex h-full flex-col">
          {kicker && <p className="text-[15px] text-white/70">{kicker}</p>}
          <p className="mt-4 max-w-[300px] text-[26px] font-medium leading-[1.15] tracking-[-0.02em]">{title}</p>
          {text && <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-white/75">{text}</p>}
          {href ? <a href={href} className={btn}>{cta}<ArrowRight className="size-4" /></a> : <button type="button" onClick={onClick} className={btn}>{cta}<ArrowRight className="size-4" /></button>}
        </div>
      </div>
    </Rise>
  )
}

/** Closing row of three links to related pages. */
export function NextSteps({ items }: { items: { label: string; text: string; href: string }[] }) {
  return (
    <section aria-label="Continue reading" className="pb-20 pt-6 lg:pb-16">
      <Container>
        <div className="text-center"><Eyebrow>Continue</Eyebrow></div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((n, i) => (
            <Rise key={n.label} delay={i * 0.06}>
              <li>
                <a href={n.href} className="group flex h-full min-h-[190px] flex-col justify-between rounded-[26px] bg-white p-7 ring-1 ring-black/[0.04] transition-colors duration-300 hover:bg-[#1C74EC]">
                  <span className="flex items-center justify-between">
                    <span className="text-sm text-[#1C74EC] group-hover:text-white/70">0{i + 1}</span>
                    <span className="flex size-11 items-center justify-center rounded-full bg-alt text-ink transition-all duration-300 group-hover:-rotate-45 group-hover:bg-white"><ArrowUpRight className="size-5" /></span>
                  </span>
                  <span>
                    <span className="block text-2xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-white">{n.label}</span>
                    <span className="mt-1.5 block text-[15px] text-body transition-colors group-hover:text-white/75">{n.text}</span>
                  </span>
                </a>
              </li>
            </Rise>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/**
 * Editorial section head: a small dotted label on the left, a large heading on the right.
 * Wrap the second clause of the heading in <span className={MUTE}> for the soft grey tail.
 */
export const MUTE = 'text-ink/35'
export function SplitHead({ label, id, children, sub, light = false }: { label: string; id?: string; children: React.ReactNode; sub?: React.ReactNode; light?: boolean }) {
  return (
    <Rise className="grid gap-5 lg:grid-cols-[minmax(0,260px)_1fr] lg:gap-10">
      <p className={`flex items-center gap-2.5 pt-2 text-[12px] font-medium uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-body'}`}>
        <span className="size-1.5 rounded-full bg-[#1C74EC]" />{label}
      </p>
      <div>
        <h2 id={id} className={`max-w-[880px] text-[32px] font-medium leading-[1.06] tracking-[-0.035em] text-balance sm:text-[40px] lg:text-[52px] ${light ? 'text-white' : 'text-ink'}`}>{children}</h2>
        {sub && <p className={`mt-5 max-w-[600px] text-[17px] leading-relaxed ${light ? 'text-white/65' : 'text-body'}`}>{sub}</p>}
      </div>
    </Rise>
  )
}
