import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bus, MapPin } from 'lucide-react'
import { HOSPITALS, IMG } from '../../shared/amc/site'
import { H2 } from './Heading'
import { Container, CountUp, EASE, Photo, SectionLabel, GRAD } from '../../shared/amc/ui'

const CAMPUS = { x: 258, y: 253 }
// Map position for each hospital, in HOSPITALS order
const PINS = [
  { x: 322, y: 183 }, // SAJ Flacq
  { x: 180, y: 210 }, // Eye, Moka
  { x: 150, y: 270 }, // ENT, Vacoas
  { x: 294, y: 84 },  // Chest, Poudre d'Or
  { x: 132, y: 196 }, // Psychiatry, Beau Bassin
]

const ISLAND = 'M243,20 C270,25 290,35 300,60 C330,100 345,140 360,180 C372,210 370,240 355,275 C340,310 325,340 308,358 C280,400 230,430 178,442 C130,450 80,430 50,410 C30,395 22,380 30,360 C45,320 55,280 70,246 C90,210 130,185 164,160 C190,120 215,60 243,20 Z'

const route = (to: { x: number; y: number }) => {
  const mx = (CAMPUS.x + to.x) / 2
  const my = (CAMPUS.y + to.y) / 2 - 40
  return `M${CAMPUS.x},${CAMPUS.y} Q${mx},${my} ${to.x},${to.y}`
}

/** Interactive map: pick a hospital and a route draws to it from the campus. */
export function HospitalMap() {
  const reduce = !!useReducedMotion()
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const h = HOSPITALS[active]

  // Tour the hospitals until the visitor picks one
  useEffect(() => {
    if (reduce || touched) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % HOSPITALS.length), 4200)
    return () => window.clearInterval(id)
  }, [reduce, touched])

  const pick = (k: number) => { setTouched(true); setActive(k) }

  return (
    <section id="hospitals" className="relative overflow-hidden bg-white py-16 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <SectionLabel>Clinical Training</SectionLabel>
            <H2 className="mt-3">Train across <em className={GRAD}>5 Mauritius government hospitals</em></H2>
            <p className="mt-4 max-w-xl text-body">Clinical training in Mauritius government hospitals, led by the multi-specialty teaching hospital at Flacq.</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-[72px] font-medium leading-none tracking-[-0.05em]"><CountUp to={5} /></p>
            <p className="max-w-[150px] text-sm leading-snug text-body">associated government hospitals across the island</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          {/* Map panel */}
          <div className="relative order-2 overflow-hidden rounded-[28px] bg-gradient-to-br from-sky-pale via-white to-sky-pale p-4 ring-1 ring-line sm:p-8">
            <svg viewBox="0 0 400 470" className="mx-auto w-full max-w-[440px]" role="img" aria-label={`Map of Mauritius showing the AMC campus and ${h.name}`}>
              <defs>
                <pattern id="map-dots" width="9" height="9" patternUnits="userSpaceOnUse">
                  <circle cx="4.5" cy="4.5" r="2.1" fill="#7FCAD3" />
                </pattern>
              </defs>
              <path d={ISLAND} fill="url(#map-dots)" />

              {/* Route from campus to the selected hospital */}
              <AnimatePresence>
                <motion.path
                  key={active}
                  d={route(PINS[active])}
                  fill="none"
                  stroke="#23338A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="1 0"
                  // framer-motion 11's SVG types reject pathLength on motion.path; it animates correctly.
                  initial={reduce ? false : ({ pathLength: 0, opacity: 1 } as never)}
                  animate={{ pathLength: 1, opacity: 1 } as never}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </AnimatePresence>

              {PINS.map((p, k) => {
                const on = k === active
                return (
                  <g key={k} onClick={() => pick(k)} className="cursor-pointer">
                    {on && !reduce && (
                      <motion.circle
                        cx={p.x} cy={p.y} r="10" fill="none" stroke="#23338A" strokeWidth="2"
                        initial={{ r: 10, opacity: 0.8 }} animate={{ r: 26, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                      />
                    )}
                    <circle cx={p.x} cy={p.y} r={on ? 11 : 8} fill={on ? '#23338A' : '#fff'} stroke={on ? '#fff' : '#0E1446'} strokeWidth="2.5" style={{ transition: 'all 200ms ease-out' }} />
                    <circle cx={p.x} cy={p.y} r="16" fill="transparent" />
                  </g>
                )
              })}

              {/* Campus */}
              <circle cx={CAMPUS.x} cy={CAMPUS.y} r="14" fill="#E9B949" stroke="#0E1446" strokeWidth="3" />
              <circle cx={CAMPUS.x} cy={CAMPUS.y} r="4" fill="#0E1446" />
              <text x={CAMPUS.x + 20} y={CAMPUS.y + 5} className="fill-ink text-[15px] font-bold" style={{ paintOrder: 'stroke', stroke: 'white', strokeWidth: 5 }}>AMC Campus</text>
            </svg>

            {/* Selected hospital card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="relative mt-4 flex items-center gap-4 rounded-[18px] bg-white p-3 shadow-float sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:max-w-[330px]"
              >
                <Photo src={IMG.hospital(h.img)} alt={h.name} className="size-20 shrink-0 rounded-[12px]" />
                <div className="min-w-0">
                  <p className="text-base font-semibold leading-snug">{h.name}</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-body"><MapPin className="size-3.5 shrink-0" /> {h.place}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Hospital list */}
          <div className="order-1 flex flex-col">
            <ol className="divide-y divide-line border-y border-line">
              {HOSPITALS.map((x, k) => {
                const on = k === active
                return (
                  <li key={x.name}>
                    <div
                      onClick={() => pick(k)}
                      onMouseEnter={() => pick(k)}
                      className="group relative flex w-full cursor-pointer items-start gap-5 py-5 text-left"
                    >
                      <span className={`pt-0.5 text-sm font-medium tabular-nums transition-colors duration-200 ${on ? 'text-brand' : 'text-muted'}`}>{String(k + 1).padStart(2, '0')}</span>
                      <span className="min-w-0 flex-1">
                        <h3 className={`text-xl font-semibold leading-snug tracking-[-0.01em] transition-colors duration-200 ${on ? 'text-ink' : 'text-ink/60 group-hover:text-ink'}`}>
                          <button type="button" aria-pressed={on} onClick={() => pick(k)} onFocus={() => pick(k)} className="text-left">{x.name}</button>
                        </h3>
                        <p className="mt-1 text-base text-body">{x.specialty} · {x.place}</p>
                      </span>
                      <span className={`mt-2 size-2.5 shrink-0 rounded-full transition-colors duration-200 ${on ? 'bg-brand' : 'bg-line'}`} />
                      {on && <motion.span layoutId="hosp-bar" className="absolute -left-4 top-5 bottom-5 w-1 rounded-full bg-brand max-lg:hidden" transition={{ duration: 0.3, ease: EASE }} />}
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="mt-6 flex items-center gap-4 rounded-[18px] bg-lime/30 p-5 ring-1 ring-lime">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lime"><Bus className="size-5" /></span>
              <p className="text-base"><span className="font-medium">Campus ↔ Flacq</span><br /><span className="text-body">Organised transport for hostel students</span></p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
