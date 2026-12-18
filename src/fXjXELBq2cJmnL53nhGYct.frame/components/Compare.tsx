import { openEligibility } from '../../shared/amc/EligibilityForm'
import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Languages, Phone, Stethoscope, Users, UtensilsCrossed, Wallet } from 'lucide-react'
import { CONTACT } from '../../shared/amc/site'
import { Container, EASE, SectionLabel } from '../../shared/amc/ui'
import { H2 } from './Heading'

/** Content exactly as in the design brief; verify every row with the client before launch. */
const COLS = ['Mauritius · AMC', 'India (private)', 'Russia / CIS', 'Philippines']
const ROWS: { label: string; icon: typeof Wallet; cells: string[] }[] = [
  { label: 'Overall cost', icon: Wallet, cells: ['₹₹ Moderate', '₹₹₹ High', '₹ Lower', '₹₹ Moderate'] },
  { label: 'Teaching language', icon: Languages, cells: ['English', 'English', 'Often partly local', 'English'] },
  { label: 'Internship (Indian students)', icon: Stethoscope, cells: ['1 yr, as NMC requires', 'Included', 'Varies', 'Varies'] },
  { label: 'Class size', icon: Users, cells: ['Small groups', 'Large', 'Large', 'Varies'] },
  { label: 'Indian food & community', icon: UtensilsCrossed, cells: ['Widely available', 'Home', 'Limited', 'Limited'] },
]

/** "₹₹ Moderate" → three rupee marks, the first two lit, then the word. */
function Cost({ v, dark }: { v: string; dark?: boolean }) {
  const n = (v.match(/₹/g) || []).length
  const word = v.replace(/₹/g, '').trim()
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="inline-flex gap-0.5 text-[17px] font-semibold">
        {[0, 1, 2].map((k) => (
          <span key={k} className={k < n ? (dark ? 'text-[#7CC4F8]' : 'text-ink') : dark ? 'text-white/20' : 'text-ink/15'}>₹</span>
        ))}
      </span>
      {word}
    </span>
  )
}

export function Compare() {
  const reduce = !!useReducedMotion()
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`
  const mail = `mailto:${CONTACT.international}?subject=${encodeURIComponent('Fee for my intake')}`
  const rise = (d = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.8, ease: EASE, delay: d },
  })
  const cell = 'flex items-center px-5 py-5 text-[15px] lg:px-6'

  return (
    <section id="fees" aria-labelledby="compare-title" className="relative scroll-mt-24 overflow-hidden bg-white pb-16 pt-6 lg:pb-24 lg:pt-8">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#E3F2FF_0%,transparent_62%)]" />
      <Container className="relative">
        <motion.div {...rise()} className="mx-auto max-w-[860px] text-center">
          <SectionLabel>Compare destinations</SectionLabel>
          <H2 id="compare-title" className="mt-3 lg:text-[52px]">
            Why Mauritius makes more sense than <em className="bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] bg-clip-text pr-[0.06em] text-transparent">other MBBS options</em>
          </H2>
        </motion.div>

        {/* Real table for search engines and screen readers */}
        <table className="sr-only">
          <caption>MBBS destinations compared</caption>
          <thead>
            <tr><th scope="col">What parents compare</th>{COLS.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label}><th scope="row">{r.label}</th>{r.cells.map((v, i) => <td key={i}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>

        {/* Visual comparison */}
        <motion.div {...rise(0.1)} aria-hidden className="relative mt-12 rounded-[32px] border border-line bg-white/80 shadow-float backdrop-blur-sm lg:mt-16">
          <p className="px-6 pt-5 text-xs font-medium text-muted md:hidden">Swipe to compare →</p>
          <div className="overflow-x-auto px-3 py-6 [scrollbar-width:thin] sm:px-5 lg:px-6">
            <div className="relative grid min-w-[860px] grid-cols-[1.3fr_1.2fr_1fr_1fr_1fr]">
              {/* Raised AMC column */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scaleY: 0.92 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                style={{ gridColumn: 2, gridRow: '1 / span 6' }}
                className="relative -my-4 origin-top overflow-hidden rounded-[24px] bg-gradient-to-b from-[#0B1238] via-[#101C55] to-[#0B1238] shadow-[0_34px_70px_-24px_rgba(11,18,56,0.65)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1C74EC] to-[#27B6F7]" />
                <span className="absolute -top-24 left-1/2 size-56 -translate-x-1/2 rounded-full bg-[#1C74EC]/40 blur-3xl" />
              </motion.div>

              {/* Header */}
              <div style={{ gridColumn: 1, gridRow: 1 }} className={`${cell} pb-6 text-[13px] font-medium uppercase tracking-[0.12em] text-muted`}>What parents compare</div>
              {COLS.map((c, i) => (
                <div key={c} style={{ gridColumn: i + 2, gridRow: 1 }} className={`${cell} relative pb-6 text-base font-medium ${i === 0 ? 'text-white' : 'text-ink'}`}>
                  {i === 0 ? (
                    <span className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] shadow-[0_0_24px_rgba(39,182,247,.55)]">
                        <Check className="size-4" strokeWidth={3} />
                      </span>
                      {c}
                    </span>
                  ) : (
                    c
                  )}
                </div>
              ))}

              {/* Rows */}
              {ROWS.map((r, ri) => (
                <div key={r.label} className="group contents">
                  <motion.div
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.3 + ri * 0.08 }}
                    style={{ gridColumn: 1, gridRow: ri + 2 }}
                    className={`${cell} gap-3 rounded-l-2xl border-t border-line text-ink transition-colors duration-200 group-hover:bg-[#F3F8FF]`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-pale text-brand transition-transform duration-300 ease-out group-hover:scale-110">
                      <r.icon className="size-4" strokeWidth={2} />
                    </span>
                    {r.label}
                  </motion.div>
                  {r.cells.map((v, i) => (
                    <motion.div
                      key={i}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.35 + ri * 0.08 + i * 0.03 }}
                      style={{ gridColumn: i + 2, gridRow: ri + 2 }}
                      className={`${cell} relative ${
                        i === 0
                          ? 'border-t border-white/10 font-semibold text-white'
                          : `border-t border-line text-body transition-colors duration-200 group-hover:bg-[#F3F8FF] ${i === COLS.length - 1 ? 'rounded-r-2xl' : ''}`
                      }`}
                    >
                      {i === 0 && !v.includes('₹') && (
                        <span className="mr-2.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#27B6F7]/20 text-[#7CC4F8]">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                      )}
                      {v.includes('₹') ? <Cost v={v} dark={i === 0} /> : v}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div {...rise(0.15)} className="mt-8 flex flex-col gap-5 rounded-[24px] bg-gradient-to-r from-[#EEF4FF] to-[#E3F2FF] p-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="text-xl font-semibold tracking-[-0.015em] sm:text-2xl">Want the exact fee for your intake?</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={openEligibility} className="btn-glass inline-flex min-h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-semibold">
              Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </button>
            <a href={tel} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/80 bg-white px-6 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-surface">
              <Phone className="size-4" /> Speak to a Counsellor
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
