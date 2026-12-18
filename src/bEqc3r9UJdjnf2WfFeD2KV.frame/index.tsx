import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Download, Mail, Phone, Upload } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { Field, inputCls } from '../shared/amc/blocks'
import { Button, EASE, FramedVisual, Section } from '../shared/amc/ui'
import { CONTACT, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const STEPS = ['Personal details', 'Academic qualification', 'Intake & country', 'Documents']

type Data = {
  firstName: string; lastName: string; email: string; phone: string; dob: string
  qualification: string; school: string; year: string; score: string
  intake: string; country: string
  files: string[]; agree: boolean
}
const EMPTY: Data = {
  firstName: '', lastName: '', email: '', phone: '', dob: '',
  qualification: '', school: '', year: '', score: '',
  intake: '', country: '', files: [], agree: false,
}
type Errors = Partial<Record<keyof Data, string>>

function validate(step: number, d: Data): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (!d.firstName.trim()) e.firstName = 'Required.'
    if (!d.lastName.trim()) e.lastName = 'Required.'
    if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = 'Enter a valid email address.'
    if (d.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number.'
    if (!d.dob) e.dob = 'Required.'
  }
  if (step === 1) {
    if (!d.qualification) e.qualification = 'Choose your qualification.'
    if (!d.school.trim()) e.school = 'Required.'
    if (!/^\d{4}$/.test(d.year)) e.year = 'Enter a 4-digit year.'
  }
  if (step === 2) {
    if (!d.intake) e.intake = 'Choose an intake.'
    if (!d.country.trim()) e.country = 'Required.'
  }
  if (step === 3) {
    if (d.files.length === 0) e.files = 'Upload at least one document.'
    if (!d.agree) e.agree = 'Please confirm the declaration.'
  }
  return e
}

export default function Application(props: Props) {
  const { onNavigate, startStep } = { ...args, ...props }
  const [step, setStep] = useState(Math.min(Math.max(startStep, 0), 4))
  const [d, setD] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const set = (k: keyof Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value })
  const done = step === 4

  const next = () => {
    const e = validate(step, d)
    setErrors(e)
    if (Object.keys(e).length === 0) setStep(step + 1)
  }

  return (
    <SitePage route="application" onNavigate={onNavigate}>
      <PageHero label="Admissions" title="Start Your *Application*" intro="Four short steps. Intakes in July and September." crumbs={['Admissions', 'Application']} />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <FramedVisual inner="p-6 sm:p-9">
            {/* Progress */}
            <div aria-label="Application progress">
              <div className="flex justify-between text-[15px] font-semibold text-body">
                <span>{done ? 'Submitted' : `Step ${step + 1} of 4 · ${STEPS[step]}`}</span>
                <span>{Math.round((step / 4) * 100)}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
                <motion.div className="h-full rounded-full bg-lime" animate={{ width: `${(step / 4) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} />
              </div>
              <ol className="mt-5 hidden gap-2 sm:grid sm:grid-cols-4">
                {STEPS.map((s, i) => (
                  <li key={s} className={`flex items-center gap-2 text-[15px] font-semibold ${i <= step ? 'text-ink' : 'text-muted'}`}>
                    <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] font-medium ${i < step ? 'bg-ink text-lime' : i === step ? 'bg-lime' : 'bg-surface'}`}>
                      {i < step ? <Check className="size-3.5" /> : i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="mt-8"
              >
                {step === 0 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="First name *" error={errors.firstName}><input className={inputCls} value={d.firstName} onChange={set('firstName')} autoComplete="given-name" /></Field>
                    <Field label="Last name *" error={errors.lastName}><input className={inputCls} value={d.lastName} onChange={set('lastName')} autoComplete="family-name" /></Field>
                    <Field label="Email *" error={errors.email}><input className={inputCls} type="email" value={d.email} onChange={set('email')} autoComplete="email" /></Field>
                    <Field label="Phone *" error={errors.phone}><input className={inputCls} type="tel" value={d.phone} onChange={set('phone')} autoComplete="tel" /></Field>
                    <Field label="Date of birth *" error={errors.dob}><input className={inputCls} type="date" value={d.dob} onChange={set('dob')} autoComplete="bday" /></Field>
                    <p className="self-end pb-3 text-[15px] text-body">You must be at least 17 by 31 December of the admission year.</p>
                  </div>
                )}
                {step === 1 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field label="Qualification *" error={errors.qualification}>
                        <select className={inputCls} value={d.qualification} onChange={set('qualification')}>
                          <option value="">Select…</option>
                          {['A-Level', '10+2 / ISC', 'Indian Intermediate Science / pre-medical', 'First year of a 3-year university degree', 'B.Sc. (Indian university)', 'Other equivalent'].map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </Field>
                    </div>
                    <Field label="School / institution *" error={errors.school}><input className={inputCls} value={d.school} onChange={set('school')} /></Field>
                    <Field label="Year of passing *" error={errors.year}><input className={inputCls} inputMode="numeric" maxLength={4} value={d.year} onChange={set('year')} /></Field>
                    <div className="sm:col-span-2">
                      <Field label="Grades / points (optional)"><input className={inputCls} placeholder="e.g. A, B, E · 21 points" value={d.score} onChange={set('score')} /></Field>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-6">
                    <fieldset>
                      <legend className="text-[15px] font-semibold">Intake *</legend>
                      <div className="mt-2 grid gap-3 sm:grid-cols-2">
                        {[
                          { v: 'July', note: 'Apply by the last working day of June' },
                          { v: 'September', note: 'Apply by the last working day of August' },
                        ].map((o) => (
                          <label key={o.v} className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-[14px] border p-4 transition-colors duration-150 ${d.intake === o.v ? 'border-ink bg-white ring-2 ring-lime' : 'border-line bg-white hover:bg-alt'}`}>
                            <input type="radio" name="intake" value={o.v} checked={d.intake === o.v} onChange={set('intake')} className="size-4 accent-ink" />
                            <span><span className="block font-medium">{o.v} intake</span><span className="text-[15px] text-body">{o.note}</span></span>
                          </label>
                        ))}
                      </div>
                      {errors.intake && <span className="mt-1 block text-[15px] text-red-700">{errors.intake}</span>}
                    </fieldset>
                    <Field label="Country of citizenship *" error={errors.country}><input className={inputCls} value={d.country} onChange={set('country')} autoComplete="country-name" /></Field>
                  </div>
                )}
                {step === 3 && (
                  <div className="space-y-5">
                    <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-line bg-alt p-6 text-center transition-colors duration-150 hover:border-brand">
                      <Upload className="size-6 text-brand" />
                      <span className="mt-3 font-medium">Upload certificates</span>
                      <span className="mt-1 text-[15px] text-body">Original certificates or certified true copies · PDF or image</span>
                      <input
                        type="file" multiple accept=".pdf,image/*" className="sr-only"
                        onChange={(e) => setD({ ...d, files: Array.from(e.target.files ?? []).map((f) => f.name) })}
                      />
                    </label>
                    {d.files.length > 0 && (
                      <ul className="space-y-2">{d.files.map((f) => <li key={f} className="flex items-center gap-2 rounded-[12px] bg-surface px-4 py-2.5 text-sm"><Check className="size-4 text-brand" />{f}</li>)}</ul>
                    )}
                    {errors.files && <span className="block text-[15px] text-red-700">{errors.files}</span>}
                    <label className="flex items-start gap-3 text-[17px]">
                      <input type="checkbox" checked={d.agree} onChange={(e) => setD({ ...d, agree: e.target.checked })} className="mt-1 size-4 accent-ink" />
                      <span>I confirm that the information I have given is accurate and complete.</span>
                    </label>
                    {errors.agree && <span className="block text-[15px] text-red-700">{errors.agree}</span>}
                  </div>
                )}
                {done && (
                  <div className="flex flex-col items-center py-10 text-center" role="status">
                    <span className="flex size-16 items-center justify-center rounded-full bg-lime"><CheckCircle2 className="size-8" /></span>
                    <h2 className="mt-6 text-3xl font-semibold tracking-tight">Application submitted</h2>
                    <p className="mt-3 max-w-md text-body">
                      Thank you{d.firstName ? `, ${d.firstName}` : ''}. The Admissions Committee will review your application and may contact you for further documents.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <Button variant="dark" onClick={() => onNavigate?.('process')}>What happens next</Button>
                      <Button variant="outline" arrow={false} onClick={() => { setD(EMPTY); setErrors({}); setStep(0) }}>Start a new application</Button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {!done && (
              <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-6">
                <Button variant="outline" arrow={false} onClick={() => { setErrors({}); setStep(Math.max(0, step - 1)) }} className={step === 0 ? 'invisible' : ''}>Back</Button>
                <Button variant={step === 3 ? 'lime' : 'dark'} arrow={step === 3} onClick={next}>{step === 3 ? 'Submit application' : 'Continue'}</Button>
              </div>
            )}
          </FramedVisual>

          {/* Side card */}
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] bg-ink p-7 text-white">
              <p className="font-serif text-lg italic text-white/80">[ Admissions ]</p>
              <p className="mt-3 text-xl font-medium">Need help applying?</p>
              <ul className="mt-5 space-y-3 text-sm">
                {CONTACT.phones.map((p) => (
                  <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`} className="flex min-h-9 items-center gap-2 hover:text-lime"><Phone className="size-4" />{p}</a></li>
                ))}
                <li><a href={`mailto:${CONTACT.admissions}`} className="flex min-h-9 items-center gap-2 break-all hover:text-lime"><Mail className="size-4 shrink-0" />{CONTACT.admissions}</a></li>
                <li><a href={`mailto:${CONTACT.international}`} className="flex min-h-9 items-center gap-2 break-all hover:text-lime"><Mail className="size-4 shrink-0" />{CONTACT.international}</a></li>
              </ul>
            </div>
            <a href="#" className="flex min-h-16 items-center gap-3 rounded-[20px] border border-line bg-white p-5 hover:bg-surface">
              <Download className="size-5 text-brand" />
              <span className="flex-1"><span className="block text-[17px] font-medium">Download application form</span><span className="text-[15px] text-body">[link]</span></span>
            </a>
            <button onClick={() => onNavigate?.('requirements')} className="flex min-h-16 w-full items-center gap-3 rounded-[20px] bg-surface p-5 text-left hover:bg-line/60">
              <Check className="size-5 text-brand" />
              <span className="text-[17px] font-medium">Check the requirements first</span>
            </button>
          </aside>
        </div>
      </Section>
    </SitePage>
  )
}

export const args = { startStep: 0 }
export const argTypes = { startStep: { control: { type: 'range', min: 0, max: 4, step: 1 } } }
