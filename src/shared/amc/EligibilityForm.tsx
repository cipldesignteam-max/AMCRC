'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, Loader2, Phone, X } from 'lucide-react'
import { CONTACT } from './site'
import { EASE } from './ui'

/* ------------------------------------------------------------------ opening */

const EVENT = 'amc:eligibility'

/** Opens the eligibility enquiry pop-up from anywhere on the site. */
export function openEligibility() {
  window.dispatchEvent(new Event(EVENT))
}

/* --------------------------------------------------------------------- data */

type Region = 'india' | 'sa' | 'me'

const REGIONS: { id: Region; label: string; code: string; centres: string[] }[] = [
  { id: 'india', label: 'India', code: '+91', centres: ['New Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai'] },
  { id: 'sa', label: 'South Africa', code: '+27', centres: ['Mauritius', 'Regional centre'] },
  { id: 'me', label: 'Middle East', code: '+971', centres: ['Mauritius', 'Regional centre'] },
]

const CODES = [
  { code: '+91', name: 'India' },
  { code: '+27', name: 'South Africa' },
  { code: '+971', name: 'UAE' },
  { code: '+966', name: 'Saudi Arabia' },
  { code: '+974', name: 'Qatar' },
  { code: '+968', name: 'Oman' },
  { code: '+965', name: 'Kuwait' },
  { code: '+973', name: 'Bahrain' },
  { code: '+230', name: 'Mauritius' },
]

type Form = {
  name: string; code: string; mobile: string; email: string; city: string
  centre: string; neet: '' | 'yes' | 'no'; message: string; abroad: boolean; consent: boolean
}
type Errors = Partial<Record<keyof Form, string>>

const blank = (r: Region): Form => ({
  name: '', code: REGIONS.find((x) => x.id === r)!.code, mobile: '', email: '', city: '',
  centre: '', neet: '', message: '', abroad: false, consent: false,
})

function validate(f: Form, region: Region): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Enter the student’s full name.'
  const digits = f.mobile.replace(/\D/g, '')
  if (!digits) e.mobile = 'Enter a mobile number.'
  else if (digits.length < 7 || digits.length > 12) e.mobile = 'Enter a valid mobile number.'
  if (!f.email.trim()) e.email = 'Enter an email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address.'
  if (!f.city.trim()) e.city = 'Enter your city.'
  if (!f.centre) e.centre = 'Choose the nearest admission centre.'
  if (region === 'india' && !f.neet) e.neet = 'Tell us if the student has appeared for NEET.'
  if (!f.abroad) e.abroad = 'Please confirm this to continue.'
  if (!f.consent) e.consent = 'Please agree to be contacted.'
  return e
}

/* -------------------------------------------------------------------- modal */

export function EligibilityModal() {
  const [open, setOpen] = useState(false)
  const [region, setRegion] = useState<Region>('india')
  const [f, setF] = useState<Form>(blank('india'))
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle')
  const panel = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const titleId = useId()

  useEffect(() => {
    const show = () => {
      lastFocus.current = document.activeElement as HTMLElement
      setOpen(true)
    }
    window.addEventListener(EVENT, show)
    return () => window.removeEventListener(EVENT, show)
  }, [])

  // Lock page scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>('input, button[data-first]')?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab' || !panel.current) return
      const els = panel.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')
      const first = els[0], last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; clearTimeout(t); window.removeEventListener('keydown', onKey) }
  }, [open])

  const close = () => {
    setOpen(false)
    lastFocus.current?.focus?.()
    // Start fresh next time once an enquiry has gone through.
    setTimeout(() => setState((s) => { if (s === 'done') { setF(blank('india')); setRegion('india'); return 'idle' } return s }), 300)
  }

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const pickRegion = (r: Region) => {
    setRegion(r)
    setF((p) => ({ ...p, code: REGIONS.find((x) => x.id === r)!.code, centre: '', neet: r === 'india' ? p.neet : '' }))
    setErrors((p) => ({ ...p, centre: undefined, neet: undefined }))
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate(f, region)
    setErrors(e)
    const firstBad = Object.keys(e)[0]
    if (firstBad) {
      panel.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, region: REGIONS.find((x) => x.id === region)!.label, page: window.location.pathname }),
      })
      setState(res.ok ? 'done' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const centres = REGIONS.find((x) => x.id === region)!.centres
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
        >
          <div aria-hidden className="fixed inset-0 bg-[#0B1238]/60 backdrop-blur-md" />
          <div onClick={(e) => { if (e.target === e.currentTarget) close() }} className="relative flex min-h-full items-end justify-center pt-12 sm:items-center sm:p-4">

          <motion.div
            ref={panel}
            role="dialog" aria-modal="true" aria-labelledby={titleId}
            initial={{ opacity: 0, y: 40, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative grid w-full max-w-[1020px] overflow-hidden rounded-t-[28px] bg-white shadow-[0_40px_120px_-20px_rgba(11,18,56,0.55)] sm:rounded-[32px] lg:grid-cols-[340px_1fr]"
          >
            {/* Side panel */}
            <aside className="relative hidden overflow-hidden bg-[#0B1238] p-9 text-white lg:flex lg:flex-col">
              <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-[340px] rounded-full bg-[#1C74EC]/40 blur-[90px]" />
              <div aria-hidden className="pointer-events-none absolute -bottom-28 -right-20 size-[280px] rounded-full bg-[#27B6F7]/20 blur-[90px]" />
              <p className="relative flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60"><span className="size-1.5 rounded-full bg-[#27B6F7]" />MBBS admissions</p>
              <p className="relative mt-6 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em]">Check your <span className="text-[#8FD3FF]">eligibility.</span></p>
              <p className="relative mt-4 text-[15px] leading-relaxed text-white/70">Share a few details and our admissions team will review them and get back to you.</p>
              <ul className="relative mt-8 space-y-3.5">
                {['Age 17 by 31 December', 'Three subjects, two sciences, 21 points', 'English at the required level'].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[14px] font-medium text-white/85">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1C74EC]"><Check className="size-3" strokeWidth={3} /></span>{t}
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto rounded-[20px] bg-white/[0.07] p-5 ring-1 ring-white/12">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8FD3FF]">Intakes</p>
                <p className="mt-1.5 text-[18px] font-semibold">July and September</p>
                <a href={tel} className="mt-4 flex items-center gap-2 text-[14px] font-semibold text-white/85 hover:text-white"><Phone className="size-4" />{CONTACT.phones[0]}</a>
              </div>
            </aside>

            {/* Form side */}
            <div className="relative flex flex-col">
              <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4 sm:px-9">
                <div>
                  <h2 id={titleId} className="text-[22px] font-semibold tracking-[-0.025em] text-ink sm:text-[26px]">
                    {state === 'done' ? 'Enquiry received' : <>Check eligibility <span className="text-ink/35 lg:hidden">for MBBS</span></>}
                  </h2>
                  {state !== 'done' && <p className="mt-1 text-[14px] font-medium text-body">Fields marked <span className="text-[#1C74EC]">*</span> are required.</p>}
                </div>
                <button onClick={close} aria-label="Close" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F3F6FB] text-ink transition-colors hover:bg-[#E6ECF6]">
                  <X className="size-5" />
                </button>
              </div>

              {state === 'done' ? (
                <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: EASE }}
                    className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-white shadow-[0_16px_40px_-12px_rgba(28,116,236,0.7)]"
                  >
                    <Check className="size-8" strokeWidth={2.6} />
                  </motion.span>
                  <p className="mt-6 text-[26px] font-semibold tracking-[-0.025em] text-ink">Thank you, {f.name.trim().split(/\s+/)[0]}.</p>
                  <p className="mt-3 max-w-[400px] text-[16px] leading-relaxed text-body">
                    Our admissions team will review the details and contact you on {f.code} {f.mobile} or at {f.email}.
                  </p>
                  <button onClick={close} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0B1238] px-7 text-[15px] font-semibold text-white">Done</button>
                </div>
              ) : (
                <form noValidate onSubmit={submit} className="flex-1 px-6 pb-7 pt-4 sm:px-9 sm:pb-8">
                  {/* Region */}
                  <fieldset>
                    <legend className="text-[13px] font-semibold text-ink">Applying from</legend>
                    <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-[#F3F6FB] p-1">
                      {REGIONS.map((r, i) => (
                        <button
                          key={r.id} type="button" data-first={i === 0 || undefined}
                          aria-pressed={region === r.id} onClick={() => pickRegion(r.id)}
                          className={`relative min-h-10 rounded-full px-2 text-[13px] font-semibold transition-colors sm:text-[14px] ${region === r.id ? 'text-white' : 'text-body hover:text-ink'}`}
                        >
                          {region === r.id && <motion.span layoutId="region-pill" className="absolute inset-0 rounded-full bg-[#0B1238]" transition={{ duration: 0.35, ease: EASE }} />}
                          <span className="relative">{r.label}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-4 grid gap-x-4 gap-y-3.5 sm:grid-cols-2">
                    <Field label="Student name" required error={errors.name} className="sm:col-span-2">
                      {(p) => <input {...p} name="name" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} placeholder="Full name" className={inputCls(!!errors.name)} />}
                    </Field>

                    <Field label="Mobile number" required error={errors.mobile}>
                      {(p) => (
                        <div className={`flex rounded-2xl bg-[#F6F8FC] ring-1 transition-shadow focus-within:ring-2 focus-within:ring-[#1C74EC] ${errors.mobile ? 'ring-red-400' : 'ring-black/[0.06]'}`}>
                          <Dropdown
                            inline name="code" label="Country code" value={f.code} onChange={(v) => set('code', v)}
                            options={CODES.map((c) => ({ value: c.code, label: c.name, hint: c.code }))}
                          />
                          <input {...p} name="mobile" type="tel" inputMode="tel" autoComplete="tel-national" value={f.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="Mobile number" className="h-12 w-full min-w-0 bg-transparent px-4 text-[15px] font-medium text-ink outline-none placeholder:text-body/60" />
                        </div>
                      )}
                    </Field>

                    <Field label="Email address" required error={errors.email}>
                      {(p) => <input {...p} name="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} placeholder="name@example.com" className={inputCls(!!errors.email)} />}
                    </Field>

                    <Field label="City" required error={errors.city}>
                      {(p) => <input {...p} name="city" autoComplete="address-level2" value={f.city} onChange={(e) => set('city', e.target.value)} placeholder="Your city" className={inputCls(!!errors.city)} />}
                    </Field>

                    <Field label="Nearest admission centre" required error={errors.centre}>
                      {(p) => (
                        <Dropdown
                          name="centre" label="Nearest admission centre" value={f.centre} onChange={(v) => set('centre', v)}
                          placeholder="Choose a centre" invalid={!!errors.centre} fieldProps={p}
                          options={centres.map((c) => ({ value: c, label: c }))}
                        />
                      )}
                    </Field>

                    <AnimatePresence initial={false}>
                      {region === 'india' && (
                        <motion.div
                          key="neet" className="overflow-hidden sm:col-span-2"
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <fieldset aria-describedby={errors.neet ? 'neet-err' : undefined}>
                            <legend className="text-[13px] font-semibold text-ink">NEET appeared <span className="text-[#1C74EC]">*</span></legend>
                            <div className="mt-2 flex gap-2">
                              {(['yes', 'no'] as const).map((v) => (
                                <label key={v} className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold ring-1 transition-colors sm:flex-none sm:px-8 ${f.neet === v ? 'bg-[#EAF3FF] text-[#1C74EC] ring-[#1C74EC]' : errors.neet ? 'bg-[#F6F8FC] text-ink ring-red-400' : 'bg-[#F6F8FC] text-ink ring-black/[0.06] hover:ring-black/15'}`}>
                                  <input type="radio" name="neet" value={v} checked={f.neet === v} onChange={() => set('neet', v)} className="sr-only" />
                                  {v === 'yes' ? 'Yes' : 'No'}
                                </label>
                              ))}
                            </div>
                            {errors.neet && <p id="neet-err" className="mt-1.5 text-[13px] font-medium text-red-600">{errors.neet}</p>}
                          </fieldset>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Field label="Your message" error={undefined} className="sm:col-span-2" hint="Optional">
                      {(p) => <textarea {...p} name="message" rows={2} value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Questions about fees, intakes or the course" className={`${inputCls(false)} h-auto resize-none py-3`} />}
                    </Field>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <Tick name="abroad" checked={f.abroad} onChange={(v) => set('abroad', v)} error={errors.abroad}>
                      I am aware that I am applying to a college outside my home country.
                    </Tick>
                    <Tick name="consent" checked={f.consent} onChange={(v) => set('consent', v)} error={errors.consent}>
                      I agree that Anna Medical College may contact me by phone, email or WhatsApp about this enquiry and use my details for that purpose.
                    </Tick>
                  </div>

                  {state === 'failed' && (
                    <p role="alert" className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-[14px] font-medium text-red-700">
                      We couldn’t send your enquiry. Please try again, or call us on {CONTACT.phones[0]}.
                    </p>
                  )}

                  <button
                    type="submit" disabled={state === 'sending'}
                    className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] px-8 text-[16px] font-semibold text-white shadow-[0_14px_36px_-14px_rgba(28,116,236,0.8)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-70 sm:w-auto"
                  >
                    {state === 'sending' ? <><Loader2 className="size-5 animate-spin" /> Sending</> : <>Check my eligibility <ArrowRight className="size-5" /></>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* -------------------------------------------------------------------- parts */

const inputCls = (bad: boolean) =>
  `h-12 w-full rounded-2xl bg-[#F6F8FC] px-4 text-[15px] font-medium text-ink outline-none ring-1 transition-shadow placeholder:text-body/60 focus:ring-2 focus:ring-[#1C74EC] ${bad ? 'ring-red-400' : 'ring-black/[0.06]'}`

function Field({
  label, required, error, hint, className = '', children,
}: {
  label: string; required?: boolean; error?: string; hint?: string; className?: string
  children: (p: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; 'aria-required'?: boolean }) => React.ReactNode
}) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[13px] font-semibold text-ink">
        <span>{label} {required && <span className="text-[#1C74EC]">*</span>}</span>
        {hint && <span className="font-medium text-body">{hint}</span>}
      </label>
      <div className="mt-2">
        {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-err` : undefined, 'aria-required': required || undefined })}
      </div>
      {error && <p id={`${id}-err`} className="mt-1.5 text-[13px] font-medium text-red-600">{error}</p>}
    </div>
  )
}

function Tick({ name, checked, onChange, error, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" aria-invalid={error ? true : undefined} />
        <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md ring-1 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#1C74EC] ${checked ? 'bg-[#1C74EC] text-white ring-[#1C74EC]' : error ? 'bg-white ring-red-400' : 'bg-white ring-black/20'}`}>
          {checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className="text-[14px] font-medium leading-relaxed text-ink/80">{children} <span className="text-[#1C74EC]">*</span></span>
      </label>
      {error && <p className="ml-8 mt-1 text-[13px] font-medium text-red-600">{error}</p>}
    </div>
  )
}

type Option = { value: string; label: string; hint?: string }

/** Custom single-select: a button plus a listbox, styled like the form fields. */
function Dropdown({
  name, value, options, onChange, placeholder, invalid, inline = false, menuClass = '', label, fieldProps,
}: {
  name: string; value: string; options: Option[]; onChange: (v: string) => void
  placeholder?: string; invalid?: boolean; inline?: boolean; menuClass?: string; label?: string
  fieldProps?: Record<string, unknown>
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const listId = useId()
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => { setActive(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(true) }
  const pick = (i: number) => { onChange(options[i].value); setOpen(false); btn.current?.focus() }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); return }
    if (e.key === 'Tab') { setOpen(false); return }
    if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(e.key)) e.preventDefault()
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) show(); return }
    if (e.key === 'ArrowDown') setActive((a) => Math.min(options.length - 1, a + 1))
    if (e.key === 'ArrowUp') setActive((a) => Math.max(0, a - 1))
    if (e.key === 'Home') setActive(0)
    if (e.key === 'End') setActive(options.length - 1)
    if (e.key === 'Enter' || e.key === ' ') pick(active)
  }

  return (
    <div ref={root} className={`relative ${inline ? 'flex shrink-0' : ''}`}>
      <button
        ref={btn} type="button" name={name} {...fieldProps}
        aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}
        className={inline
          ? 'flex h-12 items-center gap-1 rounded-l-2xl border-r border-black/[0.07] pl-4 pr-2.5 text-[15px] font-semibold text-ink outline-none focus-visible:bg-[#EAF3FF]'
          : `${inputCls(!!invalid)} flex items-center justify-between gap-3 text-left ${open ? 'ring-2 ring-[#1C74EC]' : ''}`}
      >
        <span className={`truncate ${current ? 'text-ink' : 'text-body/60'}`}>{inline ? value : current?.label ?? placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-body transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list} id={listId} role="listbox" aria-label={label}
            aria-activedescendant={`${listId}-${active}`}
            initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className={`absolute left-0 top-[calc(100%+8px)] z-30 max-h-64 origin-top overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-[0_24px_60px_-18px_rgba(11,18,56,0.35)] ring-1 ring-black/[0.06] ${inline ? 'w-60' : 'w-full'} ${menuClass}`}
          >
            {options.map((o, i) => {
              const selected = o.value === value
              return (
                <li
                  key={o.value} id={`${listId}-${i}`} data-i={i} role="option" aria-selected={selected}
                  onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${i === active ? 'bg-[#F0F5FD]' : ''} ${selected ? 'text-[#1C74EC]' : 'text-ink'}`}
                >
                  <span className="flex items-baseline gap-2.5">
                    {o.hint && <span className="w-11 shrink-0 font-semibold">{o.hint}</span>}
                    <span>{o.label}</span>
                  </span>
                  {selected && <Check className="size-4 shrink-0" strokeWidth={2.6} />}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
