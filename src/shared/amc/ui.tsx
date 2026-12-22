import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export const EASE = [0.23, 1, 0.32, 1] as const

/** Bold sans with *italic serif* emphasis: pass emphasis words wrapped in asterisks. */
/**
 * The site's heading accent: headings are solid, and their key phrase is an italic blue gradient.
 * GRAD on light backgrounds, GRAD_LIGHT on navy or photos.
 */
const ACCENT = 'bg-clip-text box-decoration-clone pr-[0.06em] font-medium italic tracking-[-0.01em] text-transparent bg-gradient-to-r'
export const GRAD = `${ACCENT} from-[#1C74EC] to-[#27B6F7]`
export const GRAD_LIGHT = `${ACCENT} from-[#8FD3FF] to-[#27B6F7]`

export function MixedHeading({
  text, as = 'h2', className = '', light = false,
}: { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string; light?: boolean }) {
  const reduce = useReducedMotion()
  const Tag = as
  const size =
    as === 'h1' ? 'text-[38px] leading-[1.05] sm:text-5xl lg:text-[64px]'
      : as === 'h2' ? 'text-[30px] leading-[1.1] sm:text-4xl lg:text-[44px]'
        : 'text-xl leading-snug'
  // Words rise into place one after another as the heading scrolls into view
  let n = 0
  const words = text.split('*').flatMap((part, i) =>
    part.split(/(\s+)/).filter(Boolean).map((w) => ({ w, em: i % 2 === 1, k: /\s/.test(w) ? -1 : n++ })),
  )
  return (
    <Tag className={`font-semibold tracking-[-0.02em] text-balance ${light ? 'text-white' : 'text-ink'} ${size} ${className}`}>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      <motion.span
        aria-hidden
        initial={reduce ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, margin: '-40px' }}
      >
        {words.map(({ w, em, k }, i) =>
          k < 0 ? <React.Fragment key={i}>{w}</React.Fragment> : (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
              <motion.span
                className={`inline-block ${em ? (light ? GRAD_LIGHT : GRAD) : ''}`}
                variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
                transition={{ duration: 0.7, ease: EASE, delay: k * 0.06 }}
              >
                {w}
              </motion.span>
            </span>
          ),
        )}
      </motion.span>
    </Tag>
  )
}

/** Thin glassy bar along the top of the window that fills with page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: x }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#1C74EC] via-[#2399F2] to-[#27B6F7] shadow-[0_0_12px_rgba(39,150,245,0.7)]"
    />
  )
}

export function SectionLabel({ children, className = '', light = false }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={`font-serif text-lg italic ${light ? 'text-white/85' : 'text-body'} ${className}`}>
      [ {children} ]
    </p>
  )
}

type BtnVariant = 'lime' | 'white' | 'dark' | 'outline'
export function Button({
  children, variant = 'lime', arrow = true, onClick, href, className = '', type = 'button',
}: {
  children: React.ReactNode; variant?: BtnVariant; arrow?: boolean; onClick?: () => void
  href?: string; className?: string; type?: 'button' | 'submit'
}) {
  const styles: Record<BtnVariant, string> = {
    lime: 'btn-glass',
    white: 'bg-white text-ink hover:bg-surface shadow-soft',
    dark: 'bg-ink text-white hover:bg-ink/85',
    outline: 'border border-line bg-white text-ink hover:bg-surface',
  }
  const cls = `inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] ${styles[variant]} ${className}`
  const inner = (<>{children}{arrow && <ArrowUpRight className="size-4" strokeWidth={2.2} />}</>)
  if (href) return <a href={href} {...(href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })} className={cls}>{inner}</a>
  return <button type={type} onClick={onClick} className={cls}>{inner}</button>
}

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>
}

export function Section({ children, className = '', alt = false, id }: { children: React.ReactNode; className?: string; alt?: boolean; id?: string }) {
  return (
    <section id={id} className={`py-16 lg:py-28 ${alt ? 'bg-alt' : 'bg-white'} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass rounded-[14px] shadow-float ${className}`}>{children}</div>
}

/** Rounded frame with a soft sky-blue gradient around its content. */
export function FramedVisual({ children, className = '', inner = '' }: { children: React.ReactNode; className?: string; inner?: string }) {
  return (
    <div className={`frame-sky rounded-[24px] p-3 sm:p-4 ${className}`}>
      <div className={`h-full rounded-[18px] bg-white ${inner}`}>{children}</div>
    </div>
  )
}

/** Fades content up once as it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Gentle bob for floating hero cards. */
export function Float({ children, className = '', offset = 0 }: { children: React.ReactNode; className?: string; offset?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: offset }}
    >
      {children}
    </motion.div>
  )
}

export function CountUp({ to, suffix = '', prefix = '' }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, reduce])
  return <span ref={ref}>{prefix}{n.toLocaleString('en-GB')}{suffix}</span>
}

export function IconTile({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink ${className}`}>
      {children}
    </span>
  )
}

/** Marks content the AMCRC team still needs to supply. */
export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`dot-grid flex items-center justify-center rounded-[18px] border border-dashed border-line bg-alt p-4 text-center text-sm font-medium text-body ${className}`}>
      [{label}]
    </div>
  )
}

/** Image that falls back to a labelled placeholder if the source is missing. */
export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Placeholder label={`Photo: ${alt}`} className={className} />
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
