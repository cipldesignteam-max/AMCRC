import React, { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Field, inputCls } from '../shared/amc/blocks'
import { Button, FramedVisual, MixedHeading, Section, SectionLabel } from '../shared/amc/ui'
import { CONTACT, LINKS, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

type Form = { name: string; email: string; phone: string; country: string; type: string; message: string }
const EMPTY: Form = { name: '', email: '', phone: '', country: '', type: 'Admissions', message: '' }

export default function Contact(props: Props) {
  const { onNavigate, submitted } = { ...args, ...props }
  const [form, setForm] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<Partial<Form>>({})
  const [sent, setSent] = useState(submitted)
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const err: Partial<Form> = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email address.'
    if (!form.message.trim()) err.message = 'Please write a short message.'
    setErrors(err)
    if (Object.keys(err).length === 0) setSent(true)
  }

  return (
    <SitePage route="contact" onNavigate={onNavigate}>
      <PageHero label="Contact" title="Get in *Touch*" intro="Our admissions team is here to help, from first question to enrolment." crumbs={['Contact']} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Contact cards */}
          <div className="space-y-4">
            <SectionLabel>Reach us</SectionLabel>
            <MixedHeading text="We'd love to *hear from you*" className="mt-3" />
            <div className="frame-sky mt-8 space-y-3 rounded-[24px] p-3 sm:p-4">
              <ContactCard icon={MapPin} title="Address">{CONTACT.address}</ContactCard>
              <ContactCard icon={Phone} title="Phone">
                {CONTACT.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block font-medium text-ink hover:text-brand">{p}</a>
                ))}
              </ContactCard>
              <ContactCard icon={Mail} title="Email">
                <a href={`mailto:${CONTACT.admissions}`} className="block break-all font-medium text-ink hover:text-brand">{CONTACT.admissions}</a>
                <span className="text-[15px]">Admissions</span>
                <a href={`mailto:${CONTACT.international}`} className="mt-2 block break-all font-medium text-ink hover:text-brand">{CONTACT.international}</a>
                <span className="text-[15px]">International admissions</span>
              </ContactCard>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <Button variant="outline" href={LINKS.indian}>Indian Students</Button>
              <Button variant="outline" href={LINKS.southAfrican}>South African Students</Button>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[24px] bg-alt p-6 sm:p-9">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                <span className="flex size-14 items-center justify-center rounded-full bg-lime"><CheckCircle2 className="size-7" /></span>
                <h2 className="mt-6 text-2xl font-semibold">Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h2>
                <p className="mt-2 max-w-sm text-body">Your message has been received. The admissions team will get back to you by email.</p>
                <Button variant="outline" arrow={false} className="mt-8" onClick={() => { setForm(EMPTY); setSent(false) }}>Send another message</Button>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" error={errors.name}><input className={inputCls} value={form.name} onChange={set('name')} autoComplete="name" /></Field>
                <Field label="Email *" error={errors.email}><input className={inputCls} type="email" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
                <Field label="Phone"><input className={inputCls} type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></Field>
                <Field label="Country"><input className={inputCls} value={form.country} onChange={set('country')} autoComplete="country-name" /></Field>
                <div className="sm:col-span-2">
                  <Field label="Enquiry type">
                    <select className={inputCls} value={form.type} onChange={set('type')}>
                      {['Admissions', 'International admissions', 'Fees', 'Student housing', 'General'].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Message *" error={errors.message}>
                    <textarea className={`${inputCls} min-h-36 py-3`} value={form.message} onChange={set('message')} />
                  </Field>
                </div>
                <div className="sm:col-span-2"><Button type="submit" className="w-full sm:w-auto">Send message</Button></div>
              </form>
            )}
          </div>
        </div>
      </Section>

      <Section alt className="!pt-0">
        <FramedVisual inner="overflow-hidden">
          <iframe
            title="Map of Anna Medical College, Montagne Blanche"
            src="https://www.google.com/maps?q=Anna+Medical+College+Montagne+Blanche+Mauritius&output=embed"
            loading="lazy"
            className="h-[360px] w-full rounded-[18px] border-0 lg:h-[440px]"
          />
        </FramedVisual>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Anna+Medical+College+Montagne+Blanche+Mauritius"
          target="_blank" rel="noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand hover:underline"
        >
          Open in Google Maps <ArrowUpRight className="size-4" />
        </a>
      </Section>
    </SitePage>
  )
}

function ContactCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="glass flex gap-4 rounded-[18px] p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface"><Icon className="size-[18px]" strokeWidth={1.75} /></span>
      <div className="min-w-0 text-[17px] text-body">
        <p className="text-[15px] font-semibold uppercase tracking-wide text-ink/60">{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  )
}

export const args = { submitted: false }
export const argTypes = { submitted: { control: 'boolean' } }
