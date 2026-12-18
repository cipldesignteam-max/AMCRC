import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Plus, Quote, X } from 'lucide-react'
import { IMG, LINKS, SINGLE_PAGE, type Navigate } from './site'
import { Button, EASE, Photo } from './ui'

/* ---------- FAQ accordion ---------- */
export function FAQAccordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className={`rounded-[18px] transition-colors duration-200 ${isOpen ? 'bg-white shadow-soft' : 'bg-surface'}`}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[17px] font-medium text-ink"
              >
                {it.q}
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-[background-color,transform] duration-200 ${isOpen ? 'rotate-45 bg-lime' : 'bg-white'}`}>
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE }} className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-[17px] leading-relaxed text-body">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

/* ---------- Fee cards with audience toggle ---------- */
export function FeeCards({ go, initial = 'mauritian' }: { go?: Navigate; initial?: 'mauritian' | 'international' }) {
  const [who, setWho] = useState(initial)
  return (
    <div>
      <div role="tablist" aria-label="Student type" className="mx-auto flex w-fit rounded-full bg-surface p-1">
        {(['mauritian', 'international'] as const).map((k) => (
          <button
            key={k} role="tab" aria-selected={who === k} onClick={() => setWho(k)}
            className={`min-h-10 whitespace-nowrap rounded-full px-3 text-[13px] font-medium min-[380px]:px-4 min-[380px]:text-sm transition-colors duration-150 sm:px-5 ${who === k ? 'bg-ink text-white' : 'text-body hover:text-ink'}`}
          >
            {k === 'mauritian' ? 'Mauritian Students' : 'International Students'}
          </button>
        ))}
      </div>

      {who === 'mauritian' ? (
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <FeeCard
            name="Tuition"
            pattern="dots"
            price="MUR 161,000" unit="/ term"
            blurb="2 terms a year, paid annually · 10 terms in total."
            items={['Examination & affiliation fees', 'Registration', 'Laboratory & ICT']}
            cta={<Button variant="outline" arrow={false} className="w-full" onClick={() => go?.('fees')}>View Fee Details</Button>}
          />
          <FeeCard
            highlight
            pattern="rings"
            name="Living"
            price="MUR 16,000" unit="/ month"
            blurb="All payable in advance."
            items={['Accommodation · MUR 7,000 / month', 'Food · MUR 5,000 / month', 'Transport · MUR 4,000 / month (required)']}
            cta={<Button className="w-full" onClick={() => go?.('housing')}>See Housing</Button>}
          />
          <FeeCard
            name="One-time & Other"
            pattern="lines"
            price="MUR 100,000" unit="caution money"
            blurb="Refundable on completion, after all dues are cleared."
            items={['Caution money · MUR 100,000 (refundable)', 'Resit fee · MUR 3,000 per subject']}
            cta={<Button variant="outline" arrow={false} className="w-full" onClick={() => go?.('refund')}>Refund Policy</Button>}
          />
        </div>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          {[
            { t: 'Indian Students', d: 'Fees, internship and FMGE / NEXT guidance for students from India.', href: LINKS.indian },
            { t: 'South African Students', d: 'Fees and admissions guidance for students from South Africa.', href: LINKS.southAfrican },
          ].map((c) => (
            <div key={c.t} className="relative isolate flex flex-col overflow-hidden rounded-[24px] bg-white p-7 shadow-soft">
              <div className="absolute inset-0 -z-10"><CornerPattern kind={c.t.startsWith('Indian') ? 'dots' : 'rings'} tone="#7FCAD3" /></div>
              <h3 className="text-xl font-semibold">{c.t}</h3>
              <p className="mt-2 text-body">{c.d}</p>
              <div className="mt-auto pt-8"><Button variant="dark" href={c.href} className="w-full">Visit amcrcadmissions.org</Button></div>
            </div>
          ))}
        </div>
      )}
      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-body">
        A financial agreement covering your payment plan is signed at admission. Hostel stay is compulsory for the first two semesters.
      </p>
    </div>
  )
}

type CornerKind = 'dots' | 'rings' | 'lines'

/** Decorative pattern that fades out from a card's top-right corner. */
export function CornerPattern({ kind, tone }: { kind: CornerKind; tone: string }) {
  const id = `corner-${kind}`
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute right-0 top-0 size-56 [mask-image:radial-gradient(circle_at_top_right,#000_0%,#000_25%,transparent_72%)]"
      viewBox="0 0 224 224"
    >
      {kind === 'dots' && (
        <>
          <defs>
            <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="7" cy="7" r="1.8" fill={tone} />
            </pattern>
          </defs>
          <rect width="224" height="224" fill={`url(#${id})`} />
        </>
      )}
      {kind === 'rings' && (
        <g fill="none" stroke={tone} strokeWidth="1.5">
          {[28, 52, 76, 100, 124, 148, 172, 196].map((r) => <circle key={r} cx="224" cy="0" r={r} />)}
        </g>
      )}
      {kind === 'lines' && (
        <g stroke={tone} strokeWidth="1.5">
          {Array.from({ length: 18 }, (_, k) => <line key={k} x1={k * 16 - 60} y1="0" x2={k * 16 + 164} y2="224" />)}
        </g>
      )}
    </svg>
  )
}

function FeeCard({ name, price, unit, blurb, items, cta, highlight, pattern = 'dots' }: {
  name: string; price: string; unit: string; blurb: string; items: string[]; cta: React.ReactNode; highlight?: boolean; pattern?: CornerKind
}) {
  const h = !!highlight
  return (
    <div className={`relative isolate grid grid-rows-[auto_auto_1fr_auto] overflow-hidden rounded-[24px] p-7 ${h ? 'bg-ink text-white shadow-[0_24px_60px_-20px_rgba(14,20,70,0.55)]' : 'bg-white shadow-soft'}`}>
      <div className="absolute inset-0 -z-10"><CornerPattern kind={pattern} tone={h ? 'rgba(255,255,255,0.16)' : '#7FCAD3'} /></div>
      <div className="flex items-center justify-between">
        <h3 className={`text-sm font-semibold ${h ? 'text-white/75' : 'text-body'}`}>{name}</h3>
        {h && <span className="btn-glass rounded-full px-3 py-1 text-xs font-medium">Most Asked</span>}
      </div>
      <div className="mt-4">
        <p className={`text-3xl font-medium tracking-tight ${h ? 'text-white' : ''}`}>{price} <span className={`text-sm font-medium ${h ? 'text-white/65' : 'text-muted'}`}>{unit}</span></p>
        <p className={`mt-2 text-sm ${h ? 'text-white/80' : 'text-body'}`}>{blurb}</p>
      </div>
      <ul className={`mt-6 space-y-3 border-t pt-5 ${h ? 'border-white/15' : 'border-line'}`}>
        {items.map((i) => (
          <li key={i} className={`flex gap-2.5 text-sm ${h ? 'text-white' : 'text-ink'}`}><span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${h ? 'bg-[#5FD0DE]' : 'bg-sky'}`} />{i}</li>
        ))}
      </ul>
      {!SINGLE_PAGE && <div className="mt-8">{cta}</div>}
    </div>
  )
}

/* ---------- Testimonials ---------- */
export const TESTIMONIALS = [
  { name: 'Dr. Nikhil Reddy', batch: 'Alumnus, 2014', quote: "It's been an honor to study and graduate from Anna medical college!! The staff and faculty were excellent and helped us graduate with flying colors. Anna medical college was the main reason which helped me to crack FMGE exam in 1st attempt with a score of 230!!" },
  { name: 'Dr. Sanjana Nagraj', batch: '[Batch]', quote: 'USMLE has been popular for the level of difficulty it sets for the various steps of examination it carries out.' },
  { name: 'Dr. Pooja Jadhav', batch: 'Alumnus, 2014', quote: 'Education is a process of re-inventing self into a desirable human being. A doctor has to admire what he/she is becoming. I have discovered this emotion while achieving my way towards MBBS from AMC, Mauritius. AMC has highly experienced and supportive faculty who have trained and motivated us throughout our journey and helped us become a skilled doctor.' },
  { name: 'Dr. Wincy Xavier', batch: 'Alumnus, 2013', quote: 'I take pride in saying that we were taught by the finest professors from some of the prestigious Indian Universities. The most important thing is that they were always available, willing to provide additional help. It was a blessing to have had such personalized attention from so many willing teachers.' },
  { name: 'Dr. Lavanya Varier', batch: 'Alumnus, 2014', quote: 'My interest in clinical specialization was piqued by the teaching and the equally rewarding clinical rotations. We were fortunate to get top notch medical education in an island as untouched and beautiful as Mauritius. Thank you, AMC, for preparing us to face the exciting world of medical practice with confidence.' },
  { name: 'Dr. Karthik Pandarinathan', batch: 'Alumnus, 2012', quote: 'The academics at college are extremely compatible to the ones you will find in India, the faculties emphasize on the basics which has definitely helped with my exams and clinical practice back home. The administration listens to you always, right from the time of joining the college to getting a license in order to practice in my country.' },
  { name: 'Dr. Alice Paulraj', batch: '2014 batch', quote: 'To start with, AMC following the Indian syllabus is one of the greatest benefits, not to forget the comfort of studying in English. This especially helps in clearing FMGE with ease and coping with the peers here at India.' },
]

export function TestimonialCarousel() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const n = TESTIMONIALS.length
  const move = (d: number) => { setDir(d); setI((v) => (v + d + n) % n) }
  const pair = [TESTIMONIALS[i], TESTIMONIALS[(i + 1) % n]]
  return (
    <div>
      <div className="relative grid gap-5 overflow-hidden lg:grid-cols-2" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          {pair.map((t, k) => (
            <motion.figure
              key={t.name}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.28, ease: EASE }}
              className={`grid grid-cols-1 overflow-hidden rounded-[24px] bg-white shadow-soft sm:grid-cols-[1fr_170px] ${k === 1 ? 'hidden lg:grid' : ''}`}
            >
              <div className="flex flex-col p-7">
                <Quote className="size-7 fill-ink text-ink" />
                <blockquote className="mt-4 text-[17px] leading-relaxed text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-[15px] text-body">{t.batch}</p>
                </figcaption>
              </div>
              <div className="hidden sm:block">
                <div className="dot-grid flex h-full items-center justify-center bg-sky-pale p-3 text-center text-xs font-medium text-body">[Photo: {t.name}]</div>
              </div>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-1.5" aria-hidden>
          {TESTIMONIALS.map((_, k) => (
            <span key={k} className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${k === i ? 'w-6 bg-ink' : 'w-1.5 bg-line'}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => move(-1)} aria-label="Previous testimonial" className="flex size-11 items-center justify-center rounded-full border border-line bg-white hover:bg-surface"><ArrowLeft className="size-4" /></button>
          <button onClick={() => move(1)} aria-label="Next testimonial" className="flex size-11 items-center justify-center rounded-full bg-ink text-white hover:bg-ink/85"><ArrowRight className="size-4" /></button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Accreditation logos ---------- */
// Official marks as published on amcrc.org/approval.html. TEC and the Medical Council
// of Mauritius have no logo on amcrc.org, so they are set as text wordmarks.
const ICON = 'https://amcrc.org/assets/icons/'
export const ACCREDITOR_LOGOS: Record<string, { label: string; full: string; src?: string }> = {
  TEC: { label: 'TEC', full: 'Tertiary Education Commission, Mauritius' },
  UTM: { label: 'UTM', full: 'University of Technology, Mauritius', src: `${ICON}utm.png` },
  MCM: { label: 'Medical Council', full: 'Medical Council of Mauritius' },
  WHO: { label: 'WHO · WDOMS', full: 'World Health Organization, World Directory of Medical Schools', src: `${ICON}who.svg` },
  MCI: { label: 'MCI / NMC', full: 'Medical Council of India / National Medical Commission', src: `${ICON}mci.png` },
  SAQA: { label: 'SAQA', full: 'South African Qualifications Authority', src: `${ICON}saqa.png` },
  ECFMG: { label: 'ECFMG', full: 'Educational Commission for Foreign Medical Graduates', src: `${ICON}ecfmg.png` },
  GAME: { label: 'GAME', full: 'Global Alliance for Medical Education', src: `${ICON}game.png` },
}
export const ACCREDITORS = Object.keys(ACCREDITOR_LOGOS)

export function AccreditorLogo({ id, className = 'h-12' }: { id: string; className?: string }) {
  const l = ACCREDITOR_LOGOS[id]
  if (!l) return null
  if (l.src) return <img src={l.src} alt={`${l.full} logo`} loading="lazy" className={`w-auto max-w-full object-contain ${className}`} />
  return (
    <span className={`flex flex-col items-center justify-center text-center leading-none ${className}`} aria-label={l.full}>
      <span className="text-[19px] font-extrabold tracking-[-0.01em] text-ink">{l.label}</span>
      <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-body">Mauritius</span>
    </span>
  )
}

export function LogoStrip() {
  const item = (id: string, copy: number) => (
    <li
      key={`${copy}-${id}`}
      title={ACCREDITOR_LOGOS[id].full}
      aria-hidden={copy > 0 || undefined}
      className="group flex h-24 w-[180px] shrink-0 items-center justify-center rounded-[16px] border border-transparent px-5 transition-colors duration-200 hover:border-line hover:bg-white sm:w-[210px]"
    >
      <AccreditorLogo id={id} className="h-14 opacity-80 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0" />
    </li>
  )
  return (
    <div className="ticker group/ticker relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="ticker-track flex w-max gap-4">
        {ACCREDITORS.map((id) => item(id, 0))}
        {ACCREDITORS.map((id) => item(id, 1))}
      </ul>
    </div>
  )
}

/* ---------- Gallery with lightbox ---------- */
export function Gallery({ images, masonry = false, strip = false }: { images: { src: string; alt: string }[]; masonry?: boolean; strip?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const row = React.useRef<HTMLDivElement>(null)
  const n = images.length
  const slide = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <>
      {strip ? (
        // One swipeable row: the whole set in a single band, with arrows on wider screens.
        <div className="relative">
          <div ref={row} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0">
            {images.map((im, k) => (
              <button key={im.src} onClick={() => setOpen(k)} className="group block h-[220px] shrink-0 snap-start overflow-hidden rounded-[20px] bg-surface sm:h-[280px]" style={{ aspectRatio: k % 3 === 0 ? '3 / 4' : '4 / 3' }} aria-label={`Open ${im.alt}`}>
                <Photo src={im.src} alt={im.alt} className="size-full transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
              </button>
            ))}
          </div>
          <div className="mt-4 hidden items-center justify-between sm:flex">
            <p className="text-sm text-body">{n} photos · tap to enlarge</p>
            <div className="flex gap-2">
              <button onClick={() => slide(-1)} aria-label="Previous photos" className="flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-ink hover:text-white"><ChevronLeft className="size-5" /></button>
              <button onClick={() => slide(1)} aria-label="Next photos" className="flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition-colors hover:bg-ink hover:text-white"><ChevronRight className="size-5" /></button>
            </div>
          </div>
        </div>
      ) : (
      <div className={masonry ? 'columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4' : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'}>
        {images.map((im, k) => (
          <button key={im.src} onClick={() => setOpen(k)} className="group block w-full overflow-hidden rounded-[18px] bg-surface" aria-label={`Open ${im.alt}`}>
            <Photo src={im.src} alt={im.alt} className={`w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${masonry ? (k % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]') : 'aspect-[4/3]'}`} />
          </button>
        ))}
      </div>
      )}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4"
            role="dialog" aria-modal="true" aria-label="Image viewer"
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(null)
              if (e.key === 'ArrowRight') setOpen((open + 1) % n)
              if (e.key === 'ArrowLeft') setOpen((open - 1 + n) % n)
            }}
            tabIndex={-1}
          >
            <button onClick={() => setOpen(null)} className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-white" aria-label="Close"><X className="size-5" /></button>
            <button onClick={() => setOpen((open - 1 + n) % n)} className="absolute left-3 flex size-11 items-center justify-center rounded-full bg-white/15 text-white" aria-label="Previous image"><ChevronLeft className="size-5" /></button>
            <motion.div key={open} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.22, ease: EASE }} className="w-full max-w-4xl">
              <Photo src={images[open].src} alt={images[open].alt} className="max-h-[80vh] w-full rounded-[18px] object-contain" />
              <p className="mt-3 text-center text-sm text-white/80">{images[open].alt} · {open + 1} / {n}</p>
            </motion.div>
            <button onClick={() => setOpen((open + 1) % n)} className="absolute right-3 flex size-11 items-center justify-center rounded-full bg-white/15 text-white" aria-label="Next image"><ChevronRight className="size-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export const campusSet = (nums: number[], label: string) => nums.map((n) => ({ src: IMG.campus(n), alt: `${label} · campus ${n}` }))

/* ---------- Form field ---------- */
export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[15px] font-semibold text-ink">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-[15px] text-red-700">{error}</span>}
    </label>
  )
}

export const inputCls = 'min-h-12 w-full rounded-[14px] border border-line bg-white px-4 text-[17px] text-ink placeholder:text-muted outline-none transition-[border-color,box-shadow] duration-150 focus:border-brand focus:ring-4 focus:ring-sky-soft'

/* ---------- Dean feature card ---------- */
export function DeanCard() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="relative pb-8 sm:pb-0">
        <div className="frame-sky rounded-[24px] p-3 sm:p-4">
          <div className="dot-grid flex aspect-[4/5] items-center justify-center rounded-[18px] bg-white text-center text-sm font-medium text-body">
            [Photo: Dr. Sivaprakasam Kuppu Rao]
          </div>
        </div>
        <div className="absolute -bottom-2 right-4 rounded-[14px] border-2 border-lime bg-white px-5 py-4 shadow-float sm:-bottom-5 sm:-right-5">
          <p className="text-2xl font-medium tracking-tight">30+ years</p>
          <p className="text-[15px] text-body">teaching experience</p>
        </div>
      </div>
      <div>
        <p className="font-serif text-lg italic text-body">[ The Dean ]</p>
        <h2 className="mt-3 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl">Dr. Sivaprakasam Kuppu Rao</h2>
        <p className="mt-2 text-[17px] font-medium text-brand">Dean · Professor of General Surgery</p>
        <p className="mt-5 text-[17px] leading-relaxed text-body">
          More than 30 years of teaching experience and 15 years of administrative experience at government and private medical colleges internationally.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-[18px] bg-surface p-4"><p className="text-2xl font-medium">30+</p><p className="text-[15px] text-body">years teaching</p></div>
          <div className="rounded-[18px] bg-surface p-4"><p className="text-2xl font-medium">15</p><p className="text-[15px] text-body">years administration</p></div>
        </div>
        <div className="dot-grid mt-6 rounded-[18px] border border-dashed border-line bg-alt p-5 text-sm font-medium text-body">[Dean's message]</div>
      </div>
    </div>
  )
}

/* ---------- Placeholder people grid ---------- */
export function PeopleGrid({ count, label }: { count: number; label: string }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, k) => (
        <li key={k} className="overflow-hidden rounded-[20px] bg-surface">
          <div className="dot-grid flex aspect-square items-center justify-center bg-sky-pale p-3 text-center text-xs font-medium text-body">[Photo]</div>
          <p className="p-4 text-[15px] font-semibold leading-snug text-body">[{label}]</p>
        </li>
      ))}
    </ul>
  )
}
