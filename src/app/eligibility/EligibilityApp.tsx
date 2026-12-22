'use client'
/** Check eligibility: one guided application, from basic details to documents and submission. */
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Download, FileText, Info, Loader2, Lock, Phone, Upload, X } from 'lucide-react'

import { Container, EASE, GRAD, GRAD_LIGHT } from '../../shared/amc/ui'
import { CONTACT } from '../../shared/amc/site'
import { Dropdown, Field, Tick, inputCls } from '../../shared/amc/fields'
import {
  BLANK, CODES, COUNTRIES, docsFor, isIndian, MAX_TOTAL, OFFICES, validateStep,
  type Doc, type DocId, type Errors, type Step, type Values,
} from '../../shared/amc/application'
import { DarkBackdrop, Eyebrow, InnerPage } from '../_ui/editorial'

const FORMS_ZIP = 'https://amcrc.org/assets/forms/all_forms.zip'
const DIGILOCKER = 'https://www.digilocker.gov.in/'

type Files = Partial<Record<DocId, File>>
type DocErrors = Partial<Record<DocId, string>>

const STEP_TEXT: Record<Step, { nav: string; title: string; em: string; sub: string }> = {
  details: { nav: 'Student details', title: 'Tell us about', em: 'the student', sub: 'All of these are required.' },
  neet: { nav: 'NEET', title: 'NEET and', em: 'DigiLocker', sub: 'For students from India.' },
  documents: { nav: 'Documents', title: 'Add the', em: 'documents', sub: 'PDF, JPG or PNG. Clear phone photos are fine.' },
  review: { nav: 'Review and submit', title: 'Check everything', em: 'before you submit', sub: 'Once submitted, the application cannot be edited.' },
}

const size = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`)

/** Phone photos are several MB each: scale them down so all documents fit in one submission. */
async function prepare(file: File): Promise<File> {
  if (file.type === 'application/pdf') return file
  if (!/^image\/(jpeg|png)$/.test(file.type)) throw new Error('type')
  if (file.size <= 350 * 1024) return file
  const img = await createImageBitmap(file)
  const k = Math.min(1, 1800 / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k)
  c.height = Math.round(img.height * k)
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.drawImage(img, 0, 0, c.width, c.height)
  img.close()
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.8))
  if (!blob || blob.size >= file.size) return file
  return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' })
}

export default function EligibilityApp() {
  const [mode, setMode] = useState<'online' | 'offline'>('online')
  return (
    <InnerPage route="eligibility">
      <section aria-labelledby="page-title" className="px-2 pt-2 sm:px-4 sm:pt-3">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0B1238] pb-28 pt-[120px] text-white sm:rounded-[40px] lg:pb-32 lg:pt-[132px]">
          <DarkBackdrop />
          <Container className="relative">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow light>MBBS application</Eyebrow>
                <h1 id="page-title" className="mt-3 text-[40px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[52px] lg:text-[60px]">
                  Check your <em className={GRAD_LIGHT}>eligibility</em>
                </h1>
                <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-white/75 sm:text-[17px]">
                  Fill in the student&rsquo;s details, add the documents and send everything to our admissions team in one go.
                </p>
              </div>
              <div role="group" aria-label="How would you like to apply?" className="grid w-full grid-cols-2 gap-1 rounded-full bg-white/10 p-1.5 sm:w-[340px]">
                {(['online', 'offline'] as const).map((m) => (
                  <button
                    key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                    className={`relative min-h-11 rounded-full text-[15px] font-semibold transition-colors ${mode === m ? 'text-ink' : 'text-white/80 hover:text-white'}`}
                  >
                    {mode === m && <motion.span layoutId="mode-pill" transition={{ duration: 0.35, ease: EASE }} className="absolute inset-0 rounded-full bg-white" />}
                    <span className="relative">{m === 'online' ? 'Apply online' : 'Apply offline'}</span>
                  </button>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section id="application" className="relative -mt-16 scroll-mt-28 pb-16 lg:-mt-20 lg:pb-24">
        <Container>
          {/* Kept mounted, so switching to offline and back does not lose what was typed */}
          <div hidden={mode !== 'online'}><Online /></div>
          {mode === 'offline' && <Offline />}
        </Container>
      </section>
    </InnerPage>
  )
}

/* ------------------------------------------------------------------ online */

function Online() {
  const [v, setV] = useState<Values>(BLANK)
  const [files, setFiles] = useState<Files>({})
  const [errors, setErrors] = useState<Errors>({})
  const [docErrors, setDocErrors] = useState<DocErrors>({})
  const [step, setStep] = useState<Step>('details')
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [failure, setFailure] = useState('')
  const [result, setResult] = useState<{ ref: string; delivered: boolean } | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const steps: Step[] = isIndian(v) || !v.country ? ['details', 'neet', 'documents', 'review'] : ['details', 'documents', 'review']
  const at = steps.indexOf(step)
  const docs = docsFor(v)
  const total = docs.reduce((n, d) => n + (files[d.id]?.size ?? 0), 0)

  const set = <K extends keyof Values>(k: K, x: Values[K]) => {
    setV((p) => ({ ...p, [k]: x }))
    setErrors((p) => ({ ...p, [k]: undefined }))
  }

  // Nothing is saved on the device, so warn before a started form is lost.
  const dirty = state !== 'done' && (!!v.name || !!v.mobile || !!v.email || Object.keys(files).length > 0)
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const toTop = () => {
    requestAnimationFrame(() => {
      const el = top.current
      if (!el) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 104, behavior: reduce ? 'auto' : 'smooth' })
      heading.current?.focus({ preventScroll: true })
    })
  }
  const go = (s: Step) => { setStep(s); setFailure(''); toTop() }
  const focusFirst = (name: string) => requestAnimationFrame(() => top.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus())

  /** Checks one step; shows its errors and focuses the first. */
  const check = (s: Step) => {
    if (s === 'documents') {
      const missing: DocErrors = {}
      docs.forEach((d) => { if (d.required && !files[d.id]) missing[d.id] = `Add the ${d.label}.` })
      setDocErrors(missing)
      const first = Object.keys(missing)[0]
      if (first) focusFirst(`doc-${first}`)
      return !first
    }
    const e = validateStep(s, v)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) focusFirst(first)
    return !first
  }

  const pick = async (id: DocId, file?: File) => {
    if (!file) return
    const err = (m: string) => setDocErrors((p) => ({ ...p, [id]: m }))
    let ready: File
    try {
      ready = await prepare(file)
    } catch {
      return err('Use a PDF, JPG or PNG file.')
    }
    const others = docs.reduce((n, d) => n + (d.id === id ? 0 : files[d.id]?.size ?? 0), 0)
    if (others + ready.size > MAX_TOTAL) return err(`This file is ${size(ready.size)}. All documents together can be up to ${size(MAX_TOTAL)}. Try a smaller PDF or a photo.`)
    setFiles((p) => ({ ...p, [id]: ready }))
    setDocErrors((p) => ({ ...p, [id]: undefined }))
  }

  const submit = async () => {
    // Re-check everything: earlier answers may have changed which documents are needed.
    for (const s of steps) {
      if (!check(s)) { if (s !== step) { setStep(s); toTop() } return }
    }
    setState('sending')
    setFailure('')
    const body = new FormData()
    body.set('application', JSON.stringify(v))
    docs.forEach((d) => { const f = files[d.id]; if (f) body.set(d.id, f) })
    try {
      const res = await fetch('/api/application', { method: 'POST', body })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setResult({ ref: data.ref, delivered: data.delivered })
        setState('done')
        toTop()
        return
      }
      setFailure(
        res.status === 413 ? 'Your documents are too large to send together. Please use smaller files.'
          : data.error === 'file-type' ? 'One of the documents could not be read. Please use PDF, JPG or PNG files.'
            : `We couldn’t submit your application. Nothing has been sent. Please try again, or call ${CONTACT.phones[0]}.`,
      )
    } catch {
      setFailure(`We couldn’t confirm your application was received. Check your connection, then call ${CONTACT.phones[0]} before sending it again.`)
    }
    setState('idle')
  }

  if (state === 'done' && result) return <div ref={top}><Done v={v} result={result} headingRef={heading} /></div>

  const text = STEP_TEXT[step]
  return (
    <div ref={top} className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
      {/* Progress */}
      <aside className="rounded-[24px] bg-white p-5 sm:p-6 lg:sticky lg:top-28">
        <p className="text-[14px] font-semibold text-ink lg:hidden">Step {at + 1} of {steps.length} · <span className="text-body">{text.nav}</span></p>
        <div aria-hidden className="mt-3 flex gap-1.5 lg:hidden">
          {steps.map((s, i) => <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= at ? 'bg-gradient-to-r from-[#1C74EC] to-[#27B6F7]' : 'bg-line'}`} />)}
        </div>
        <ol className="hidden space-y-1 lg:block">
          {steps.map((s, i) => {
            const done = i < at
            const on = i === at
            return (
              <li key={s}>
                <button
                  type="button" disabled={!done} onClick={() => go(s)} aria-current={on ? 'step' : undefined}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl px-3 text-left text-[15px] font-semibold ${on ? 'bg-alt text-ink' : done ? 'text-ink hover:bg-alt' : 'text-body'}`}
                >
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] ${done || on ? 'bg-[#1C74EC] text-white' : 'bg-alt text-body'}`}>
                    {done ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                  </span>
                  {STEP_TEXT[s].nav}
                </button>
              </li>
            )
          })}
        </ol>
        <div className="mt-5 hidden border-t border-line pt-5 lg:block">
          <p className="text-[14px] text-body">Application fee</p>
          <Fee />
          <a href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} className="mt-5 flex items-center gap-2 text-[14px] font-semibold text-brand hover:underline"><Phone className="size-4" />{CONTACT.phones[0]}</a>
        </div>
      </aside>

      {/* Current step */}
      <form noValidate onSubmit={(e) => { e.preventDefault(); if (step === 'review') submit(); else if (check(step)) go(steps[at + 1]) }} className="min-w-0 rounded-[24px] bg-white p-5 sm:p-8 lg:p-10">
        <h2 ref={heading} tabIndex={-1} style={{ outline: 'none' }} className="text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">
          {text.title} <em className={GRAD}>{text.em}</em>
        </h2>
        <p className="mt-1.5 text-[15px] text-body">{text.sub}</p>

        <div className="mt-7">
          {step === 'details' && <Details v={v} set={set} errors={errors} />}
          {step === 'neet' && <Neet v={v} set={set} errors={errors} />}
          {step === 'documents' && (
            <Documents
              docs={docs} files={files} errors={docErrors} total={total} digilocker={isIndian(v) && v.digilocker === 'yes'} onPick={pick}
              onRemove={(id) => setFiles((p) => { const n = { ...p }; delete n[id]; return n })}
            />
          )}
          {step === 'review' && <Review v={v} set={set} errors={errors} docs={docs} files={files} go={go} />}
        </div>

        {failure && <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-[15px] font-medium text-red-700">{failure}</p>}

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {at > 0 ? (
            <button type="button" disabled={state === 'sending'} onClick={() => go(steps[at - 1])} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-alt disabled:opacity-50">
              <ArrowLeft className="size-4" /> Back
            </button>
          ) : <span />}
          <button type="submit" disabled={state === 'sending'} className="btn-glass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold disabled:opacity-70">
            {state === 'sending' ? <><Loader2 className="size-4 animate-spin" /> Submitting</> : step === 'review' ? <>Submit application <ArrowRight className="size-4" /></> : <>Continue <ArrowRight className="size-4" /></>}
          </button>
        </div>
      </form>
    </div>
  )
}

function Fee() {
  return (
    <p className="mt-1 flex items-baseline gap-2.5">
      <span className="text-[30px] font-semibold leading-none tracking-[-0.03em] text-ink">₹0</span>
      <del className="text-[18px] font-medium text-body"><span className="sr-only">Usual fee </span>₹100</del>
    </p>
  )
}

type StepProps = { v: Values; set: <K extends keyof Values>(k: K, x: Values[K]) => void; errors: Errors }

/* ---------------------------------------------------------------- 1 details */

function Details({ v, set, errors }: StepProps) {
  const pickCountry = (name: string) => {
    set('country', name)
    set('code', COUNTRIES.find((c) => c.name === name)?.code ?? '+91')
  }
  // The student must be 17 by 31 December of the year of admission.
  const year = /^\d{4}-/.test(v.dob) ? Number(v.dob.slice(0, 4)) + 17 : 0
  const early = year > new Date().getFullYear() && year < 2100

  return (
    <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Choice name="country" legend="Country of origin" value={v.country} options={COUNTRIES.map((c) => [c.name, c.name])} onChange={pickCountry} error={errors.country} />
      </div>

      <Field label="Student’s full name" required error={errors.name}>
        {(p) => <input {...p} name="name" autoComplete="name" maxLength={120} value={v.name} onChange={(e) => set('name', e.target.value)} placeholder="As on the passport" className={inputCls(!!errors.name)} />}
      </Field>
      <div>
        <Field label="Date of birth" required error={errors.dob}>
          {(p) => <input {...p} name="dob" type="date" autoComplete="bday" min="1950-01-01" value={v.dob} onChange={(e) => set('dob', e.target.value)} className={inputCls(!!errors.dob)} />}
        </Field>
        {early && !errors.dob && <p className="mt-1.5 text-[13px] font-medium text-body">Students must be 17 by 31 December of the year they join, so the earliest intake is {year}.</p>}
      </div>

      <Field label="Mobile number" required error={errors.mobile}>
        {(p) => (
          <div className={`flex rounded-2xl bg-[#F6F8FC] ring-1 transition-shadow focus-within:ring-2 focus-within:ring-[#1C74EC] ${errors.mobile ? 'ring-red-400' : 'ring-black/[0.06]'}`}>
            <Dropdown inline name="code" label="Country code" value={v.code} onChange={(x) => set('code', x)} options={CODES.map((c) => ({ value: c.code, label: c.name, hint: c.code }))} />
            <input {...p} name="mobile" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={20} value={v.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="Mobile number" className="h-12 w-full min-w-0 bg-transparent px-4 text-[15px] font-medium text-ink outline-none placeholder:text-body/60" />
          </div>
        )}
      </Field>
      <Field label="Email address" required error={errors.email}>
        {(p) => <input {...p} name="email" type="email" autoComplete="email" maxLength={160} value={v.email} onChange={(e) => set('email', e.target.value)} placeholder="name@example.com" className={inputCls(!!errors.email)} />}
      </Field>
      <Field label="City" required error={errors.city} className="sm:col-span-2">
        {(p) => <input {...p} name="city" autoComplete="address-level2" maxLength={80} value={v.city} onChange={(e) => set('city', e.target.value)} placeholder="Where the student lives now" className={inputCls(!!errors.city)} />}
      </Field>
    </div>
  )
}

/* ------------------------------------------------------------------- 2 neet */

function Choice({ name, legend, value, options, onChange, error }: { name: string; legend: string; value: string; options: [string, string][]; onChange: (x: string) => void; error?: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-err` : undefined}>
      <legend className="text-[16px] font-semibold text-ink">{legend} <span className="text-[#1C74EC]">*</span></legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(([x, label]) => (
          <label key={x} className={`flex min-h-12 min-w-[104px] cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 text-[15px] font-semibold ring-1 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#1C74EC] ${value === x ? 'bg-[#EAF3FF] text-[#1C74EC] ring-[#1C74EC]' : error ? 'bg-[#F6F8FC] text-ink ring-red-400' : 'bg-[#F6F8FC] text-ink ring-black/[0.06] hover:ring-black/15'}`}>
            <input type="radio" name={name} value={x} checked={value === x} onChange={() => onChange(x)} className="sr-only" />
            {value === x && <Check className="size-4" strokeWidth={2.6} />}{label}
          </label>
        ))}
      </div>
      {error && <p id={`${name}-err`} className="mt-2 text-[13px] font-medium text-red-600">{error}</p>}
    </fieldset>
  )
}

const YES_NO: [string, string][] = [['yes', 'Yes'], ['no', 'No']]

function Neet({ v, set, errors }: StepProps) {
  const now = new Date().getFullYear()
  return (
    <div className="space-y-8">
      <Choice
        name="neet" legend="Has the student appeared for NEET in the last 3 years?" value={v.neet} options={YES_NO} error={errors.neet}
        onChange={(x) => { set('neet', x as Values['neet']); if (x === 'no') { set('neetYear', ''); set('neetPassed', '') } }}
      />
      {v.neet === 'yes' && (
        <>
          <Choice name="neetYear" legend="Which year? If more than one, choose the latest." value={v.neetYear} options={[now, now - 1, now - 2].map((y) => [String(y), String(y)])} onChange={(x) => set('neetYear', x)} error={errors.neetYear} />
          <Choice name="neetPassed" legend="Did the student pass NEET?" value={v.neetPassed} options={YES_NO} onChange={(x) => set('neetPassed', x as Values['neetPassed'])} error={errors.neetPassed} />
        </>
      )}
      {(v.neet === 'no' || v.neetPassed === 'no') && (
        <Note>Indian students who plan to practise in India after a foreign MBBS need to qualify NEET-UG. You can still send this application, and our admissions team will advise you.</Note>
      )}
      <Choice name="digilocker" legend="Are the student’s certificates in DigiLocker?" value={v.digilocker} options={YES_NO} onChange={(x) => set('digilocker', x as Values['digilocker'])} error={errors.digilocker} />
    </div>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-[#EAF3FF] px-4 py-3.5 text-[15px] leading-relaxed text-ink">
      <Info aria-hidden className="mt-0.5 size-[18px] shrink-0 text-[#1C74EC]" />
      <div>{children}</div>
    </div>
  )
}

/* -------------------------------------------------------------- 3 documents */

function Documents({ docs, files, errors, total, digilocker, onPick, onRemove }: {
  docs: Doc[]; files: Files; errors: DocErrors; total: number; digilocker: boolean
  onPick: (id: DocId, f?: File) => void; onRemove: (id: DocId) => void
}) {
  return (
    <div>
      {digilocker && (
        <div className="mb-6">
          <Note>
            Download the certificates from DigiLocker as PDFs, then add them here.{' '}
            <a href={DIGILOCKER} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-brand underline-offset-4 hover:underline">Open DigiLocker <ArrowUpRight className="size-3.5" /></a>
          </Note>
        </div>
      )}
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-2">
        {docs.map((d) => <DocSlot key={d.id} doc={d} file={files[d.id]} error={errors[d.id]} onPick={onPick} onRemove={onRemove} />)}
      </ul>
      <p className="mt-5 text-[14px] text-body" aria-live="polite">
        {size(total).replace('1 KB', total ? '1 KB' : '0 KB')} of {size(MAX_TOTAL)} used. Large photos are made smaller automatically.
      </p>
    </div>
  )
}

function DocSlot({ doc, file, error, onPick, onRemove }: { doc: Doc; file?: File; error?: string; onPick: (id: DocId, f?: File) => void; onRemove: (id: DocId) => void }) {
  const id = `doc-${doc.id}`
  return (
    <li className={`rounded-2xl p-4 ring-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#1C74EC] ${error ? 'bg-red-50/50 ring-red-400' : file ? 'bg-[#EAF3FF] ring-[#1C74EC]/30' : 'bg-[#F6F8FC] ring-black/[0.06]'}`}>
      <div className="flex items-center gap-3">
        <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${file ? 'bg-[#1C74EC] text-white' : 'bg-white text-[#1C74EC]'}`}>
          {file ? <Check className="size-5" strokeWidth={2.6} /> : <FileText className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-snug text-ink">{doc.label}{doc.required && <span className="text-[#1C74EC]"> *</span>}</p>
          <p id={`${id}-note`} className={`text-[13px] text-body ${file ? 'truncate' : ''}`}>{file ? `${file.name} · ${size(file.size)}` : `${doc.note}${doc.required ? '' : ' · if you have it now'}`}</p>
        </div>
        {file && (
          <button type="button" onClick={() => onRemove(doc.id)} aria-label={`Remove ${doc.label}`} className="flex size-10 shrink-0 items-center justify-center rounded-full text-body hover:bg-white hover:text-ink"><X className="size-4" /></button>
        )}
        <label className={`${file ? 'hidden sm:inline-flex' : 'inline-flex'} min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-[14px] font-semibold text-ink ring-1 ring-black/[0.08] transition-colors hover:ring-[#1C74EC]`}>
          {file ? 'Change' : <><Upload className="size-3.5" /> Add</>}
          <span className="sr-only"> {doc.label}</span>
          <input
            type="file" name={id} accept="application/pdf,image/jpeg,image/png" className="sr-only"
            aria-describedby={error ? `${id}-err` : `${id}-note`} aria-invalid={error ? true : undefined}
            onChange={(e) => { onPick(doc.id, e.target.files?.[0]); e.target.value = '' }}
          />
        </label>
      </div>
      {error && <p id={`${id}-err`} className="mt-2.5 text-[13px] font-medium text-red-600">{error}</p>}
    </li>
  )
}

/* ----------------------------------------------------------------- 4 review */

const fullMobile = (v: Values) => `${v.code} ${v.mobile}`.trim()
const niceDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function Review({ v, set, errors, docs, files, go }: StepProps & { docs: Doc[]; files: Files; go: (s: Step) => void }) {
  const groups: { step: Step; title: string; rows: [string, string][] }[] = [
    {
      step: 'details', title: 'Student details', rows: [
        ['Country of origin', v.country], ['Full name', v.name], ['Date of birth', niceDate(v.dob)],
        ['Mobile', fullMobile(v)], ['Email', v.email], ['City', v.city],
      ],
    },
    ...(isIndian(v) ? [{
      step: 'neet' as Step, title: 'NEET', rows: [
        ['Appeared in the last 3 years', v.neet === 'yes' ? `Yes, ${v.neetYear}` : 'No'],
        ...(v.neet === 'yes' ? [['Passed', v.neetPassed === 'yes' ? 'Yes' : 'No']] : []),
        ['Certificates in DigiLocker', v.digilocker === 'yes' ? 'Yes' : 'No'],
      ] as [string, string][],
    }] : []),
    { step: 'documents', title: 'Documents', rows: docs.map((d) => [d.label, files[d.id] ? 'Added' : 'Not added']) },
  ]
  return (
    <div>
      <div className="divide-y divide-line border-y border-line">
        {groups.map((g) => (
          <section key={g.step} aria-label={g.title} className="py-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-ink">{g.title}</h3>
              <button type="button" onClick={() => go(g.step)} className="min-h-10 px-2 text-[14px] font-semibold text-brand hover:underline">Edit<span className="sr-only"> {g.title}</span></button>
            </div>
            <dl className="mt-1.5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {g.rows.map(([k, x]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[13px] text-body">{k}</dt>
                  <dd className={`break-words text-[15px] font-medium ${x === 'Not added' ? 'text-body' : 'text-ink'}`}>{x}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="mt-7 grid items-end gap-5 sm:grid-cols-2">
        <Field label="Nearest admission office" required error={errors.office}>
          {(p) => <Dropdown name="office" label="Nearest admission office" value={v.office} onChange={(x) => set('office', x)} placeholder="Choose an office" invalid={!!errors.office} fieldProps={p} options={OFFICES.map((o) => ({ value: o, label: o }))} />}
        </Field>
        <div className="flex min-h-12 items-center justify-between gap-4 self-end rounded-2xl bg-alt px-5 py-2">
          <span className="text-[15px] font-semibold text-ink">Application fee</span>
          <Fee />
        </div>
      </div>

      <div className="mt-6 flex gap-3 rounded-2xl bg-[#FFF6DF] px-4 py-3.5 text-[15px] leading-relaxed text-[#4d3a08]">
        <Lock aria-hidden className="mt-0.5 size-[18px] shrink-0" />
        <p><strong className="font-semibold">Check the information before you submit.</strong> Once submitted, it cannot be edited.</p>
      </div>

      <div className="mt-6">
        <Tick name="consent" checked={v.consent} onChange={(x) => set('consent', x)} error={errors.consent}>
          I confirm these details are correct. I agree that Anna Medical College may use them, and the documents I have added, to review this application and contact me about it. If the student is under 18, I am their parent or guardian.
        </Tick>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------- after */

function Done({ v, result, headingRef }: { v: Values; result: { ref: string; delivered: boolean }; headingRef: React.RefObject<HTMLHeadingElement> }) {
  return (
    <div className="rounded-[24px] bg-white px-6 py-14 text-center sm:py-20">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-white"><Check className="size-8" strokeWidth={2.6} /></span>
      <h2 ref={headingRef} tabIndex={-1} style={{ outline: 'none' }} className="mt-6 text-[30px] font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
        {result.delivered ? <>Application <em className={GRAD}>submitted</em></> : <>Test <em className={GRAD}>complete</em></>}
      </h2>
      {result.delivered ? (
        <p className="mx-auto mt-3 max-w-[480px] text-[16px] leading-relaxed text-body">Our admissions team has received it and will contact you on {fullMobile(v)} or at {v.email}.</p>
      ) : (
        <p className="mx-auto mt-3 max-w-[480px] text-[16px] leading-relaxed text-body">The form works, but this application was not sent or saved. The admin team&rsquo;s destination has not been connected yet.</p>
      )}
      <dl className="mx-auto mt-8 grid max-w-[480px] gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
        {[['Reference number', result.ref], ['Admission office', v.office]].map(([k, x]) => (
          <div key={k} className="bg-alt px-5 py-4"><dt className="text-[13px] text-body">{k}</dt><dd className="mt-0.5 text-[17px] font-semibold text-ink">{x}</dd></div>
        ))}
      </dl>
      <a href="/" className="btn-glass mt-8 inline-flex min-h-12 items-center rounded-full px-7 text-[15px] font-semibold">Back to home</a>
    </div>
  )
}

function Offline() {
  return (
    <div className="grid gap-8 rounded-[24px] bg-white p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[32px]">Print, fill in <em className={GRAD}>and post</em></h2>
        <p className="mt-3 text-[16px] leading-relaxed text-body">Download the application forms, complete them, and send the originals with the required documents.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={FORMS_ZIP} className="btn-glass inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold"><Download className="size-4" /> Download all forms</a>
          <a href="/admissions#adm-apply" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-alt px-6 text-[15px] font-semibold text-ink hover:bg-line">See each form</a>
        </div>
      </div>
      <div className="border-t border-line pt-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
        <p className="text-[14px] text-body">Send the originals to</p>
        <address className="mt-2 text-[17px] not-italic leading-relaxed text-ink">
          <strong className="font-semibold">Director of Admissions</strong><br />Anna Medical College<br />No 28 Luxor Building<br />Labourdonnais Street<br />Port Louis, Mauritius
        </address>
        <a href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline">Admission offices in India <ArrowRight className="size-4" /></a>
      </div>
    </div>
  )
}
