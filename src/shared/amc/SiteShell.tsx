import React, { useEffect, useState } from 'react'
import { Assistant } from './Assistant'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight, BadgeCheck, BookOpen, Building2, Check, ChevronDown, ChevronRight, FileText,
  Footprints, Globe, GraduationCap, Heart, HelpCircle, Home, Mail, MapPin, Menu, MessageCircle,
  Phone, Receipt, Sparkles, Sun, Target, Users, Wallet, X,
} from 'lucide-react'
import { CONTACT, IMG, LINKS, SOCIAL, NAV, ONE_PAGE_NAV, SINGLE_PAGE, scrollToSection, type Navigate, type NavItem, type Route } from './site'
import { Button, Container, EASE, MixedHeading, SectionLabel } from './ui'

const ICONS: Record<string, React.ElementType> = {
  sparkles: Sparkles, target: Target, users: Users, badge: BadgeCheck, building: Building2,
  book: BookOpen, grad: GraduationCap, check: Check, steps: Footprints, wallet: Wallet,
  receipt: Receipt, file: FileText, help: HelpCircle, globe: Globe, sun: Sun, home: Home, heart: Heart,
}

/** Every page: announcement bar, floating nav, the page, footer and chat pill. */
export function SitePage({
  route, onNavigate, children, clearNav = false, assistant = false,
}: { route: Route; onNavigate?: Navigate; children: React.ReactNode; clearNav?: boolean; assistant?: boolean }) {
  const go: Navigate = (r) => {
    onNavigate?.(r)
    if (!SINGLE_PAGE) window.scrollTo({ top: 0 })
  }
  return (
    <div className="min-h-full bg-white font-sans text-ink">
      <AnnouncementBar />
      <FloatingNav route={route} go={go} clear={clearNav} />
      <main className="-mt-[80px] sm:-mt-[84px]">{children}</main>
      <Footer go={go} applying={route === 'eligibility'} />
      {SINGLE_PAGE && route !== 'eligibility' && <MobileBar />}
      {/* The floating chat would cover the form's buttons */}
      {route !== 'eligibility' && (assistant ? <Assistant go={go} /> : <ChatPill go={go} />)}
    </div>
  )
}

export function AnnouncementBar() {
  // Publishes the bar's height as --bulletin-h so full-screen sections can leave room for it.
  const bar = React.useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = bar.current
    if (!el) return
    const set = () => document.documentElement.style.setProperty('--bulletin-h', `${el.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={bar} className="bg-ink px-4 py-2.5 text-center text-sm leading-snug text-white/85 sm:text-[15px]">
      <span className="font-semibold text-white">Indian students:</span> 1-year internship as required by NMC ·{' '}
      <a href={LINKS.internshipLetter} target="_blank" rel="noreferrer" className="whitespace-nowrap font-semibold text-lime underline-offset-4 hover:underline">
        Read the letter ↗
      </a>
    </div>
  )
}

export const CREST = '/brand/amc-emblem.png'

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${dark ? '' : 'bg-white p-1'}`}>
        <img src={CREST} alt="Anna Medical College logo" className="size-full object-contain" />
      </span>
      <span className="leading-none">
        <span className={`block whitespace-nowrap text-[17px] font-bold tracking-tight ${dark ? 'text-ink' : 'text-white'}`}>Anna Medical College</span>
        <span className={`mt-1 block text-[11px] font-medium uppercase tracking-[0.16em] ${dark ? 'text-brand' : 'text-lime'}`}>Mauritius</span>
      </span>
    </span>
  )
}

function FloatingNav({ route, go, clear = false }: { route: Route; go: Navigate; clear?: boolean }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // While the phone menu is open, the floating WhatsApp and assistant buttons step aside.
  useEffect(() => {
    document.documentElement.classList.toggle('has-menu-open', mobile)
    return () => document.documentElement.classList.remove('has-menu-open')
  }, [mobile])
  // Over the home video the bar is see-through with white type until the page scrolls.
  const onVideo = clear && !solid

  const isActive = (label: string, r?: Route, items?: NavItem[]) =>
    r === route || !!items?.some((i) => i.route === route)

  return (
    <div className="sticky -top-2 z-50 px-3 pt-5 sm:-top-3 sm:px-6 sm:pt-6">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-4 rounded-full bg-white pl-4 pr-2 shadow-soft ${onVideo ? 'border border-transparent !bg-transparent shadow-none' : ''}`}
      >
        <button onClick={() => go('home')} className="rounded-full" aria-label="Anna Medical College home">
          <Logo dark={!onVideo} />
        </button>

        {SINGLE_PAGE ? (
          <ul className="hidden items-center xl:flex">
            {ONE_PAGE_NAV.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href ?? `/#${l.id}`}
                  aria-current={l.route && route === l.route ? 'page' : undefined}
                  onClick={(e) => { if (l.href) return; e.preventDefault(); scrollToSection(l.id) }}
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-sm font-medium 2xl:px-3 transition-colors duration-150 aria-[current=page]:font-semibold ${onVideo ? 'text-white/75 hover:text-white aria-[current=page]:text-white' : 'text-ink hover:text-brand aria-[current=page]:text-brand'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((g) => (
            <li
              key={g.label}
              className="relative"
              onMouseEnter={() => g.items && setOpen(g.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                onClick={() => (g.route ? go(g.route) : setOpen(open === g.label ? null : g.label))}
                aria-expanded={g.items ? open === g.label : undefined}
                className={`flex min-h-11 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors duration-150 ${onVideo ? (isActive(g.label, g.route, g.items) ? 'text-white' : 'text-white/75 hover:text-white') : isActive(g.label, g.route, g.items) ? 'text-brand' : 'text-ink hover:text-brand'}`}
              >
                {g.label}
                {g.items && <ChevronDown className={`size-3.5 transition-transform duration-200 ${open === g.label ? 'rotate-180' : ''}`} />}
              </button>
              <AnimatePresence>
                {g.items && open === g.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-[20px] border border-white bg-white/95 p-2 shadow-float backdrop-blur-xl">
                      {g.items.map((it) => (
                        <DropdownItem key={it.label} item={it} onPick={(r) => { setOpen(null); go(r) }} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
        )}

        <div className="flex items-center gap-2">
          <a href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} className={`hidden min-h-11 items-center gap-1.5 whitespace-nowrap px-2 text-sm font-medium xl:flex ${onVideo ? 'text-white hover:text-white/80' : 'text-ink hover:text-brand'}`}>
            <Phone className="size-4" /> {CONTACT.phones[0]}
          </a>
          <span className={route === 'eligibility' ? 'hidden' : 'hidden sm:block'}>
            <Button variant={onVideo ? 'white' : 'dark'} arrow={false} href="/eligibility">Check Eligibility</Button>
          </span>
          <button
            onClick={() => setMobile(true)}
            className={`flex size-11 items-center justify-center rounded-full xl:hidden ${onVideo ? 'bg-white text-ink' : 'bg-ink text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>{mobile && <MobileSheet route={route} go={(r) => { setMobile(false); go(r) }} onClose={() => setMobile(false)} />}</AnimatePresence>
    </div>
  )
}

function DropdownItem({ item, onPick }: { item: NavItem; onPick: (r: Route) => void }) {
  const Icon = ICONS[item.icon] ?? Sparkles
  const body = (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface text-ink transition-colors duration-150 group-hover:bg-lime">
        <Icon className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 text-left">
        <span className="flex items-center gap-1 text-sm font-semibold text-ink">
          {item.label}{item.href && <ArrowUpRight className="size-3.5 text-muted" />}
        </span>
        <span className="block truncate text-[15px] text-body">{item.desc}</span>
      </span>
    </>
  )
  const cls = 'group flex w-full items-center gap-3 rounded-[14px] p-2.5 transition-colors duration-150 hover:bg-alt'
  if (item.href) return <a href={item.href} target="_blank" rel="noreferrer" className={cls}>{body}</a>
  return <button onClick={() => item.route && onPick(item.route)} className={cls}>{body}</button>
}

function MobileSheet({ route, go, onClose }: { route: Route; go: Navigate; onClose: () => void }) {
  const [exp, setExp] = useState<string | null>(null)
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE }}
      className="fixed inset-0 z-[70] overflow-y-auto bg-white/90 px-4 pb-8 pt-3 backdrop-blur-2xl xl:hidden"
      role="dialog" aria-modal="true" aria-label="Menu"
    >
      <div className="flex h-[60px] items-center justify-between rounded-full bg-white pl-4 pr-2 shadow-soft">
        <Logo />
        <button onClick={onClose} className="flex size-11 items-center justify-center rounded-full bg-surface" aria-label="Close menu">
          <X className="size-5" />
        </button>
      </div>
      {SINGLE_PAGE ? (
        <ul className="mt-6 divide-y divide-line">
          {ONE_PAGE_NAV.map((l) => (
            <li key={l.id}>
              <a
                href={l.href ?? `/#${l.id}`}
                onClick={(e) => { if (l.href) return; e.preventDefault(); onClose(); window.setTimeout(() => scrollToSection(l.id), 220) }}
                className="flex min-h-14 w-full items-center text-lg font-semibold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
      <ul className="mt-6 divide-y divide-line">
        {NAV.map((g) => (
          <li key={g.label}>
            {g.items ? (
              <>
                <button
                  onClick={() => setExp(exp === g.label ? null : g.label)}
                  aria-expanded={exp === g.label}
                  className="flex min-h-14 w-full items-center justify-between text-left text-lg font-semibold"
                >
                  {g.label}
                  <ChevronDown className={`size-5 transition-transform duration-200 ${exp === g.label ? 'rotate-180' : ''}`} />
                </button>
                {exp === g.label && (
                  <div className="pb-3">
                    {g.items.map((it) => <DropdownItem key={it.label} item={it} onPick={go} />)}
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => g.route && go(g.route)}
                className={`flex min-h-14 w-full items-center text-lg font-semibold ${g.route === route ? 'text-brand' : ''}`}
              >
                {g.label}
              </button>
            )}
          </li>
        ))}
      </ul>
      )}
      <Button className="mt-6 w-full" href="/eligibility">Check Eligibility</Button>
      <a href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} className="mt-3 flex min-h-11 items-center justify-center text-sm font-medium">
        Call us · {CONTACT.phones[0]}
      </a>
    </motion.div>
  )
}

/** Shorter sky-photo hero for inner pages. */
export function PageHero({
  label, title, intro, crumbs, image, children,
}: {
  label: string; title: string; intro?: string; crumbs: string[]; image?: string; children?: React.ReactNode
}) {
  return (
    <header className="relative overflow-hidden">
      <img src={image ?? IMG.heroSky} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/20 to-white" />
      <Container className="relative flex flex-col items-center pb-16 pt-[140px] text-center lg:pb-24 lg:pt-[170px]">
        <SectionLabel light>{label}</SectionLabel>
        <MixedHeading as="h1" text={title} light className="mt-3 max-w-3xl [text-shadow:0_2px_20px_rgba(14,20,70,0.25)]" />
        {intro && <p className="mt-4 max-w-xl text-base text-white [text-shadow:0_1px_12px_rgba(14,20,70,0.4)] sm:text-lg">{intro}</p>}
        <nav aria-label="Breadcrumb" className="glass mt-7 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] text-body shadow-soft">
          <span>Home</span>
          {crumbs.map((c, i) => (
            <React.Fragment key={c}>
              <ChevronRight className="size-3.5 text-muted" />
              <span className={i === crumbs.length - 1 ? 'font-medium text-ink' : ''}>{c}</span>
            </React.Fragment>
          ))}
        </nav>
        {children}
      </Container>
    </header>
  )
}

function Footer({ go, applying = false }: { go: Navigate; applying?: boolean }) {
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`
  const mail = `mailto:${CONTACT.international}?subject=${encodeURIComponent('MBBS eligibility check')}`
  const cols: { title: string; links: { label: string; section?: string; route?: Route; href?: string }[] }[] = [
    { title: 'Explore', links: [
      { label: 'About us', href: '/about' }, { label: 'Academics', href: '/academics' },
      { label: 'Student life', href: '/students' }, { label: 'Contact us', href: '/contact' },
    ] },
    { title: 'Admissions', links: [
      { label: 'Admissions', href: '/admissions' }, { label: 'Fees & refunds', href: '/admissions#adm-fees' },
      { label: 'Application forms', href: '/admissions#adm-apply' }, { label: 'FAQ', href: '/faq' }, { label: 'Blog', href: '/blog' },
    ] },
  ]
  const follow = (l: { section?: string; route?: Route; href?: string }) => (l.href ? window.location.assign(l.href) : l.section ? scrollToSection(l.section) : l.route && go(l.route))
  return (
    <footer id="contact" className="bg-[#0B1238] text-white">
      {/* Final band */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1C74EC] via-[#1F86F0] to-[#27B6F7]">
        <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.12]" />
        <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-white/20 blur-3xl" />
        <Container className="relative flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div>
            <p className="text-[clamp(26px,3.2vw,40px)] font-semibold leading-tight tracking-[-0.025em]">July and September intakes are open.</p>
            <p className="mt-2 text-base text-white/85 sm:text-lg">Our admissions team will guide you from application to enrolment.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {!applying && <a href="/eligibility" className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-white px-6 text-[15px] font-semibold text-ink shadow-float transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97]">
              Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </a>}
            <a href={tel} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/15">
              <Phone className="size-4" /> Speak to a Counsellor
            </a>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:py-16">
          <div className="space-y-4 text-[15px] text-white/70">
            <p className="text-lg font-semibold text-white">Anna Medical College</p>
            <p className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-[#8FD3FF]" /> Montagne Blanche, Mauritius</p>
            <a href={tel} className="flex gap-2.5 hover:text-white"><Phone className="mt-0.5 size-4 shrink-0 text-[#8FD3FF]" /> {CONTACT.phones[0]}</a>
            <a href={`mailto:${CONTACT.international}`} className="flex gap-2.5 break-all hover:text-white"><Mail className="mt-0.5 size-4 shrink-0 text-[#8FD3FF]" /> {CONTACT.international}</a>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">{c.title}</p>
              <ul className="mt-4 space-y-1">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <button onClick={() => follow(l)} className="inline-flex min-h-9 items-center text-[15px] text-white/80 transition-colors hover:text-white">{l.label}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Follow us</p>
            <ul className="mt-4 space-y-1">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 text-[15px] text-white/80 transition-colors hover:text-white">
                    {s.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 py-6 text-sm text-white/55">
          <span>© {new Date().getFullYear()} Anna Medical College</span>
          <span>Medical Council of Mauritius · WHO · Tertiary Education Commission · University of Technology, Mauritius</span>
        </div>
      </Container>
    </footer>
  )
}

/** Phone-only sticky bar once the hero has scrolled away. */
function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('has-mobile-bar', show)
    return () => document.documentElement.classList.remove('has-mobile-bar')
  }, [show])
  const tel = `tel:${CONTACT.phones[0].replace(/\s/g, '')}`
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-[55] flex gap-2 border-t border-line bg-white/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
        >
          <a href={tel} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white text-[15px] font-semibold text-ink">
            <Phone className="size-4" /> Call
          </a>
          <a href="/eligibility" className="btn-glass flex min-h-12 flex-[1.6] items-center justify-center gap-1.5 rounded-full text-[15px] font-semibold">
            Check Eligibility <ArrowUpRight className="size-4" strokeWidth={2.2} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ChatPill({ go }: { go: Navigate }) {
  return (
    <button
      onClick={() => go('contact')}
      className="fixed bottom-5 right-5 z-40 flex min-h-12 items-center gap-2 rounded-full bg-ink pl-3 pr-5 text-sm font-semibold text-white shadow-float transition-transform duration-150 ease-out active:scale-[0.97]"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-lime text-ink"><MessageCircle className="size-4" /></span>
      <span className="hidden sm:inline">Chat with Admissions</span>
      <span className="sm:hidden">Chat</span>
    </button>
  )
}
