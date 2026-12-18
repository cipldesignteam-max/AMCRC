import React, { useRef } from 'react'
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion'

const ROW_A = ['MBBS in Mauritius', 'Since 2012', '5 associated hospitals', 'July & September intakes']
const ROW_B = ['USMLE', 'FMGE / NEXT', 'MRCP', 'LMCC', 'Small-group teaching', 'Clinical training from the start']

const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** A line of words that drifts on its own and speeds up (or reverses) with the scroll. */
function Row({ words, base, outline = false }: { words: string[]; base: number; outline?: boolean }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1500, 0, 1500], [-5, 0, 5], { clamp: false })
  const dir = useRef(1)
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    if (b < 0) dir.current = -1
    else if (b > 0) dir.current = 1
    x.set(x.get() + dir.current * base * (delta / 1000) * (1 + Math.abs(b)))
  })

  const line = (copy: number) => (
    <span className="flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 text-[clamp(40px,7vw,104px)] font-semibold leading-none tracking-[-0.04em] ${outline ? 'text-transparent [-webkit-text-stroke:1.5px_#2399F2]' : 'text-[#2A3163]'}`}
          >
            {w}
          </span>
          <span className="size-[clamp(10px,1.2vw,18px)] shrink-0 rotate-45 rounded-[3px] bg-gradient-to-br from-[#1C74EC] to-[#27B6F7]" />
        </span>
      ))}
    </span>
  )

  return (
    <div className="flex overflow-hidden">
      <motion.div style={{ x: reduce ? 0 : pos }} className="flex w-max">
        {line(0)}
        {line(1)}
      </motion.div>
    </div>
  )
}

export function ScrollMarquee() {
  return (
    <section aria-label="AMC at a glance" className="relative overflow-hidden bg-white py-10 lg:py-16">
      <div className="space-y-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] lg:space-y-5">
        <Row words={ROW_A} base={-2.2} />
        <Row words={ROW_B} base={2.2} outline />
      </div>
    </section>
  )
}
