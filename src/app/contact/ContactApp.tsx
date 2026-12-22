'use client'
/** Contact: built only from amcrc.org/contact.html and the application page's postal address. */
import React from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Printer, Send } from 'lucide-react'

import { Container, GRAD_LIGHT } from '../../shared/amc/ui'
import { CONTACT, IMG, LINKS, SOCIAL } from '../../shared/amc/site'
import {
  BLUE_EM, BarMeter, BlueCard, CenterHead, DarkBackdrop, Eyebrow, Figure, Heading, HeroButton, InnerPage, Kicker, MUTE, NextSteps, PageHero, Rise, SplitHead, Widget, scrollToChapter,
} from '../_ui/editorial'

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`

const CENTRES: { city: string; phones: string[] }[] = [
  { city: 'Chennai', phones: ['+91 99403 14534'] },
  { city: 'Bengaluru', phones: ['+91 98856 33971'] },
  { city: 'New Delhi', phones: ['+91 97176 21740', '+91 11 4222 9027', '+91 88005 86211'] },
  { city: 'Hyderabad', phones: ['+91 90520 17837'] },
  { city: 'Mumbai', phones: ['+91 70398 84826', '+91 93248 88760', '+91 22 4749 4090'] },
]

const NEXT = [
  { label: 'Admissions', text: 'Eligibility, fees and application forms.', href: '/admissions' },
  { label: 'Student life', text: 'Hostels, house rules and life in Mauritius.', href: '/students' },
  { label: 'FAQ', text: 'Answers to the questions parents ask most.', href: '/#faq' },
]

export default function ContactApp() {
  return (
    <InnerPage route="contact">
      <PageHero
        tall={false}
        crumb="Contact us"
        image={IMG.campus(6)}
        line1="Talk to us"
        line2={<>before <em className={GRAD_LIGHT}>you decide.</em></>}
        facts={[
          ['Call', `${CONTACT.phones[0]} · ${CONTACT.phones[1]}`],
          ['Email', CONTACT.international],
          ['Visit', 'Sans Souci Road, Montagne Blanche, Mauritius'],
        ]}
        actions={<>
          <HeroButton href={tel(CONTACT.phones[0])}>Call the college</HeroButton>
          <HeroButton ghost onClick={() => scrollToChapter('con-india')}>Admission centres in India</HeroButton>
        </>}
      />
      <Reach />
      <Visit />
      <India />
      <Online />
      <NextSteps items={NEXT} />
    </InnerPage>
  )
}

/* ---------------------------------------------------------------- ways to reach */

const ORBIT = [
  { city: 'Chennai', x: 50, y: 4 },
  { city: 'Bengaluru', x: 92, y: 38 },
  { city: 'New Delhi', x: 76, y: 88 },
  { city: 'Hyderabad', x: 24, y: 88 },
  { city: 'Mumbai', x: 8, y: 38 },
]

function Reach() {
  const rows: { k: string; items: { v: string; href?: string }[] }[] = [
    { k: 'Call', items: CONTACT.phones.map((p) => ({ v: p, href: tel(p) })) },
    { k: 'Email', items: [CONTACT.international, CONTACT.admissions].map((e) => ({ v: e, href: `mailto:${e}` })) },
    { k: 'Apply online', items: [{ v: 'Indian students', href: LINKS.indian }, { v: 'South African students', href: LINKS.southAfrican }] },
    { k: 'Fax', items: [{ v: '+230 438 1203' }, { v: '+230 212 5837' }] },
  ]
  return (
    <section aria-labelledby="reach-title" className="pb-14 pt-16 lg:pb-20 lg:pt-24">
      <Container>
        <SplitHead label="Get in touch" id="reach-title" sub="Admission centres in India are listed further down the page.">
          The admissions team <span className={MUTE}>is a call away.</span>
        </SplitHead>
        <div className="mt-10 border-t border-ink/15 lg:mt-14 lg:ml-[300px]">
          {rows.map((r, i) => (
            <Rise key={r.k} delay={i * 0.05}>
              <div className="grid gap-1 border-b border-line py-5 sm:grid-cols-[160px_1fr] sm:gap-8">
                <p className="pt-2 text-[13px] font-medium text-body">{r.k}</p>
                <ul className={`grid gap-x-8 ${r.items.some((it) => it.v.length > 24) ? "" : "md:grid-cols-2"}`}>
                  {r.items.map((it) => (
                    <li key={it.v}>
                      {it.href ? (
                        <a href={it.href} {...(it.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} className={`group flex items-center justify-between gap-3 py-1.5 tracking-[-0.02em] text-ink transition-colors hover:text-[#1C74EC] sm:text-[24px] ${it.v.length > 24 ? "text-[16px]" : "text-[20px]"}`}>
                          <span className="[overflow-wrap:anywhere]">{it.v}</span>
                          <ArrowUpRight className="size-5 shrink-0 text-ink/30 transition-colors group-hover:text-[#1C74EC]" />
                        </a>
                      ) : <span className="block py-1.5 text-[20px] tracking-[-0.02em] text-ink sm:text-[24px]">{it.v}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </Rise>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- visit */

function Visit() {
  return (
    <section aria-labelledby="visit-title" className=" py-14 lg:py-14">
      <Container>
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Rise>
            <div className="flex h-full flex-col gap-5">
              <div className="flex-1 rounded-[32px] bg-white p-8 ring-1 ring-line">
                <Kicker>Campus</Kicker>
                <h2 id="visit-title" className="mt-5 text-[26px] font-semibold sm:text-[32px] leading-tight tracking-[-0.02em] text-ink">Sans Souci Road,<br /><em className={BLUE_EM}>Montagne Blanche</em></h2>
                <p className="mt-2 text-body">Mauritius</p>
                <a href="https://www.google.com/maps/search/?api=1&query=Anna+Medical+College+Montagne+Blanche+Mauritius" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/85">
                  <MapPin className="size-4" /> Get directions
                </a>
              </div>
              <div className="relative flex-1 overflow-hidden rounded-[32px] bg-[#0B1238] p-8 text-white">
                <DarkBackdrop />
                <div className="relative">
                  <Kicker light>Admissions office · for forms</Kicker>
                  <p className="mt-5 text-xl font-semibold leading-snug">Director of Admissions</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">No 28 Luxor Building, Labourdonnais Street, Port Louis, Mauritius</p>
                  <a href="/admissions#adm-apply" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8FD3FF] hover:underline">Download the application forms <ArrowUpRight className="size-4" /></a>
                </div>
              </div>
            </div>
          </Rise>
          <Rise delay={0.08}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-[32px] ring-1 ring-line">
              <iframe
                title="Map of Anna Medical College, Montagne Blanche"
                src="https://www.google.com/maps?q=Anna+Medical+College+Montagne+Blanche+Mauritius&output=embed"
                loading="lazy"
                className="size-full min-h-[420px] border-0"
              />
            </div>
          </Rise>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- india */

function India() {
  return (
    <section id="con-india" aria-labelledby="india-title" className="scroll-mt-28 py-14 lg:py-14">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Rise className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>In India</Eyebrow>
            <Heading id="india-title" className="mt-8">Authorised <em className={BLUE_EM}>admission centres.</em></Heading>
            <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-body">Meet a counsellor in your own city.</p>
          </Rise>
          <Rise delay={0.08}>
            <ul className="border-t border-ink/15">
              {CENTRES.map((c, i) => (
                <li key={c.city} className="grid gap-3 border-b border-ink/10 py-7 sm:grid-cols-[200px_1fr]">
                  <p className="flex items-baseline gap-3">
                    <span className="text-lg text-[#1C74EC]">0{i + 1}</span>
                    <span className="text-2xl font-medium tracking-[-0.01em] text-ink">{c.city}</span>
                  </p>
                  <ul className="flex flex-wrap gap-2 sm:justify-end">
                    {c.phones.map((p) => (
                      <li key={p}>
                        <a href={tel(p)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold text-ink ring-1 ring-black/[0.04] transition-colors hover:bg-ink hover:text-white">
                          <Phone className="size-3.5" />{p}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- online */

function Online() {
  return (
    <section aria-labelledby="online-title" className=" pb-16 lg:pb-24">
      <Container>
        <Rise>
          <div className="relative overflow-hidden rounded-[36px] bg-[#0B1238] text-white">
            <DarkBackdrop />
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
              <div>
                <Send className="size-7 text-[#8FD3FF]" strokeWidth={1.5} />
                <Heading id="online-title" light className="mt-8 !text-[34px] sm:!text-[44px]">Ready to apply <em className={GRAD_LIGHT}>online?</em></Heading>
                <div className="mt-8 space-y-3">
                  {[['Indian students', LINKS.indian], ['South African students', LINKS.southAfrican]].map(([k, href]) => (
                    <a key={k} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl bg-white/[0.08] px-5 py-4 ring-1 ring-white/10 transition-colors hover:bg-white hover:text-ink">
                      <span className="font-medium">Apply: {k}</span>
                      <ArrowUpRight className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="lg:border-l lg:border-white/15 lg:pl-16">
                <Kicker light>Follow the college</Kicker>
                <ul className="mt-6 border-t border-white/15">
                  {SOCIAL.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-white/10 py-5 text-2xl font-medium tracking-[-0.02em] transition-colors hover:text-[#8FD3FF]">
                        {s.label}<ArrowUpRight className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Rise>
      </Container>
    </section>
  )
}
