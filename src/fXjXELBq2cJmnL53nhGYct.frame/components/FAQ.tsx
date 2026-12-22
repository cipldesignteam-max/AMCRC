import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Phone, Plus } from 'lucide-react'
import { CONTACT } from '../../shared/amc/site'
import { Container, EASE, SectionLabel, GRAD } from '../../shared/amc/ui'
import { H2 } from './Heading'

import { GROUPS } from '../../shared/amc/faq'

/** Grouped FAQ: heading, topics and answers on one centred axis. Every answer stays in the HTML. */
export function FAQ() {
  const reduce = !!useReducedMotion()
  const [g, setG] = useState(0)
  const [open, setOpen] = useState<string | null>(GROUPS[0].items[0].q)
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GROUPS.flatMap((x) => x.items).filter((x) => !x.a.includes('[')).map((x) => ({
      '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a },
    })),
  }

  const pick = (k: number) => { setG(k); setOpen(GROUPS[k].items[0].q) }

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-24 overflow-hidden bg-alt py-16 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div aria-hidden className="pointer-events-none absolute -right-48 top-10 size-[560px] rounded-full bg-[#D6F0FF]/70 blur-3xl" />

      <Container className="relative">
        <div>
          {/* Topics */}
          <div>
            <motion.div
              className="text-center"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <SectionLabel>FAQ</SectionLabel>
              <H2 id="faq-title" className="mt-3">
                MBBS in Mauritius: <em className={GRAD}>your questions answered</em>
              </H2>
            </motion.div>

            <div role="tablist" aria-label="FAQ topics" className="mx-auto mt-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {GROUPS.map((x, k) => {
                const on = k === g
                return (
                  <button
                    key={x.name}
                    role="tab"
                    id={`faq-tab-${k}`}
                    aria-selected={on}
                    aria-controls={`faq-panel-${k}`}
                    onClick={(e) => {
                      pick(k)
                      // Bring a half-hidden tab into view on narrow screens, without moving the page
                      const t = e.currentTarget, bar = t.parentElement!
                      bar.scrollTo({ left: t.offsetLeft - bar.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
                    }}
                    className={`relative flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-5 text-center text-[15px] font-semibold transition-colors duration-200 ${on ? 'text-white' : 'text-body hover:bg-alt hover:text-ink'}`}
                  >
                    {on && <motion.span layoutId="faq-pill" transition={{ duration: 0.4, ease: EASE }} className="absolute inset-0 -z-0 rounded-[inherit] bg-ink" />}
                    <span className="relative">{x.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Answers: all groups rendered, only the chosen one shown */}
          <div className="mx-auto mt-8 max-w-[860px] lg:mt-10">
            {GROUPS.map((x, k) => (
              <div key={x.name} role="tabpanel" id={`faq-panel-${k}`} aria-labelledby={`faq-tab-${k}`} hidden={k !== g}>
                <AnimatePresence mode="wait">
                  {k === g && (
                    <motion.ul
                      key={k}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="space-y-3"
                    >
                      {x.items.map((it, i) => {
                        const on = open === it.q
                        const id = `faq-${k}-${i}`
                        return (
                          <li key={it.q} className="group overflow-hidden rounded-[22px] bg-white">
                            <h3>
                              <button
                                type="button"
                                aria-expanded={on}
                                aria-controls={`${id}-a`}
                                id={`${id}-q`}
                                onClick={() => setOpen(on ? null : it.q)}
                                className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7"
                              >
                                <span className={`font-mono text-xs tracking-[0.15em] transition-colors duration-200 ${on ? 'text-brand' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
                                <span className="flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] sm:text-lg">{it.q}</span>
                                <span className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${on ? 'btn-glass rotate-45' : 'bg-alt text-ink group-hover:bg-sky-pale'}`}>
                                  <Plus className="size-4" strokeWidth={2.2} />
                                </span>
                              </button>
                            </h3>
                            <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                              <div className="overflow-hidden">
                                <p className="px-5 pb-6 pl-[3.6rem] text-base leading-relaxed text-body sm:px-7 sm:pl-[4.6rem]">{it.a}</p>
                              </div>
                            </div>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
                {/* Closed panels still expose their text to crawlers */}
                {k !== g && (
                  <ul className="sr-only">{x.items.map((it) => <li key={it.q}><h3>{it.q}</h3><p>{it.a}</p></li>)}</ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-x-6 gap-y-4 text-center sm:flex-row">
            <p className="flex flex-wrap items-center justify-center gap-x-2 text-[15px] text-body">
              <Phone aria-hidden className="size-4 text-brand" />
              <span className="font-semibold text-ink">Still unsure?</span> Our admissions team will help.
              <a href={tel} className="font-semibold text-brand hover:underline">{CONTACT.phones[0]}</a>
            </p>
            <a href="/faq" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline">All questions <ArrowRight className="size-4" /></a>
          </div>
        </div>
      </Container>
    </section>
  )
}
