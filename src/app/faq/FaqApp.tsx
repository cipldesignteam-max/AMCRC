'use client'
/** FAQ: every question on one page, grouped by topic, with a search filter. */
import React, { useEffect, useMemo, useState } from 'react'
import { Mail, Phone, Plus, Search, X } from 'lucide-react'

import { Container, GRAD, GRAD_LIGHT } from '../../shared/amc/ui'
import { CONTACT, IMG } from '../../shared/amc/site'
import { GROUPS } from '../../shared/amc/faq'
import { InnerPage, PageHero, Rise, SplitHead } from '../_ui/editorial'

const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`
const slug = (s: string) => 'faq-' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0)

function Item({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
  return (
    <li className="border-b border-line">
      <h3>
        <button type="button" id={`${id}-q`} aria-expanded={open} aria-controls={`${id}-a`} onClick={onToggle} className="group flex w-full items-center gap-5 py-5 text-left">
          <span className={`flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors sm:text-[18px] ${open ? 'text-[#1C74EC]' : 'text-ink group-hover:text-[#1C74EC]'}`}>{q}</span>
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-[#1C74EC] text-white' : 'bg-white text-ink ring-1 ring-line'}`}>
            <Plus className="size-4" strokeWidth={2.2} />
          </span>
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="max-w-[680px] pb-6 pr-12 text-[16px] font-medium leading-relaxed text-body">{a}</p>
        </div>
      </div>
    </li>
  )
}

export default function FaqApp() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<string | null>(GROUPS[0].items[0].q)
  const [active, setActive] = useState(GROUPS[0].name)

  const q = query.trim().toLowerCase()
  const groups = useMemo(
    () => GROUPS.map((g) => ({ ...g, items: q ? g.items.filter((it) => (it.q + ' ' + it.a).toLowerCase().includes(q)) : g.items })).filter((g) => g.items.length),
    [q],
  )
  const found = groups.reduce((n, g) => n + g.items.length, 0)

  // Highlight the topic being read.
  useEffect(() => {
    const onScroll = () => {
      let cur = GROUPS[0].name
      for (const g of GROUPS) {
        const el = document.getElementById(slug(g.name))
        if (el && el.getBoundingClientRect().top < 200) cur = g.name
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const jump = (name: string) => {
    const el = document.getElementById(slug(name))
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
  }

  return (
    <InnerPage route="faq">
      <PageHero
        crumb="FAQ"
        image={IMG.campus(20)}
        tall={false}
        line1="Questions parents"
        line2={<>ask us <em className={GRAD_LIGHT}>most often.</em></>}
        facts={[
          ['Questions', `${TOTAL} answered`],
          ['Topics', `${GROUPS.length}, from eligibility to visas`],
          ['Still unsure?', `Call ${CONTACT.phones[0]}`],
        ]}
      />

      <section aria-labelledby="faq-title" className="py-14 lg:py-20">
        <Container>
          <SplitHead label="FAQ" id="faq-title">
            Straight answers, <span className={GRAD}>topic by topic.</span>
          </SplitHead>

          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
            {/* Topics rail */}
            <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="FAQ topics" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
                {GROUPS.map((g) => {
                  const on = active === g.name && !q
                  return (
                    <button
                      key={g.name} type="button" onClick={() => jump(g.name)}
                      className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-full px-4 text-[14px] font-semibold transition-colors lg:rounded-xl lg:px-4 ${on ? 'bg-[#0B1238] text-white' : 'bg-white text-ink ring-1 ring-line hover:ring-ink/30 lg:bg-transparent lg:ring-0 lg:hover:bg-white'}`}
                    >
                      <span className="whitespace-nowrap">{g.name}</span>
                      <span className={`text-[12px] ${on ? 'text-[#8FD3FF]' : 'text-body'}`}>{g.items.length}</span>
                    </button>
                  )
                })}
              </nav>
              <div className="relative mt-6 hidden overflow-hidden rounded-[22px] bg-[#0B1238] p-5 text-white lg:block">
                <div aria-hidden className="pointer-events-none absolute -right-14 -top-16 size-44 rounded-full bg-[#1C74EC]/40 blur-[60px]" />
                <p className="relative text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8FD3FF]">Not answered here?</p>
                <a href={tel(CONTACT.phones[0])} className="relative mt-3 flex items-center gap-2 text-[16px] font-semibold hover:text-[#8FD3FF]"><Phone className="size-4" />{CONTACT.phones[0]}</a>
                <a href={`mailto:${CONTACT.international}`} className="relative mt-2 flex items-center gap-2 text-[14px] font-semibold text-white/80 hover:text-white"><Mail className="size-4" />Email admissions</a>
              </div>
            </aside>

            {/* Questions */}
            <div>
              <Rise>
                <label className="relative block">
                  <span className="sr-only">Search the questions</span>
                  <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-body" />
                  <input
                    type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search, for example NEET, hostel or IELTS"
                    className="h-14 w-full rounded-full bg-white pl-14 pr-14 text-[16px] font-medium text-ink ring-1 ring-line placeholder:text-body/70 focus:outline-none focus:ring-2 focus:ring-[#1C74EC] [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query && (
                    <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-alt text-ink"><X className="size-4" /></button>
                  )}
                </label>
                {q && <p className="mt-3 pl-2 text-[14px] font-medium text-body" aria-live="polite">{found} {found === 1 ? 'answer' : 'answers'} for &ldquo;{query.trim()}&rdquo;</p>}
              </Rise>

              {groups.length === 0 ? (
                <div className="mt-8 rounded-[22px] bg-white p-8 text-center ring-1 ring-line">
                  <p className="text-[18px] font-semibold text-ink">No answer matches that yet.</p>
                  <p className="mt-2 text-[15px] font-medium text-body">Call <a href={tel(CONTACT.phones[0])} className="text-[#1C74EC]">{CONTACT.phones[0]}</a> and the admissions team will help.</p>
                </div>
              ) : (
                groups.map((g) => (
                  <div key={g.name} id={slug(g.name)} className="mt-10 scroll-mt-32">
                    <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-3">
                      <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink sm:text-[28px]">{g.name}</h2>
                      <span className="text-[13px] font-medium text-body">{g.items.length} {g.items.length === 1 ? 'question' : 'questions'}</span>
                    </div>
                    <ul>
                      {g.items.map((it, i) => (
                        <Item
                          key={it.q} q={it.q} a={it.a} id={`${slug(g.name)}-${i}`}
                          open={open === it.q || !!q}
                          onToggle={() => setOpen(open === it.q ? null : it.q)}
                        />
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>
        </Container>
      </section>
    </InnerPage>
  )
}
