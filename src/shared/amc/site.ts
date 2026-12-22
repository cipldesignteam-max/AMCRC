// Routes, navigation, contacts and imagery for the AMC site.

export type Route =
  | 'home' | 'about' | 'academics' | 'admissions' | 'students' | 'advantages' | 'mission' | 'admin' | 'approval' | 'campus'
  | 'curriculum' | 'faculty' | 'requirements' | 'process' | 'fees' | 'refund'
  | 'application' | 'mauritius' | 'housing' | 'activity' | 'contact' | 'styleguide' | 'blog' | 'faq' | 'eligibility'

export type Navigate = (route: Route) => void

export const LINKS = {
  faqs: 'https://hcimauritius.gov.in/pages?id=9avme&subid=Xe0vb&nextid=dyP7b',
  alumni: 'https://amcrcalumni.com',
  indian: 'https://amcrcadmissions.org/',
  southAfrican: 'https://amcrcadmissions.org/study-abroad-south-africa',
  internshipLetter: 'https://amcrc.org/Medical%20Council%20Mauritius%2002.10.23.pdf',
}

export const SOCIAL = [
  { label: 'Facebook', href: 'https://www.facebook.com/Anna-Medical-College-And-Research-Centre-351778368222139' },
  { label: 'Twitter / X', href: 'https://twitter.com/anna_medical' },
]

export const CONTACT = {
  address: 'Anna Medical College, Sans Souci Road, Montagne Blanche, Mauritius',
  phones: ['+230 437 2630', '+230 5290 3752'],
  admissions: 'admissionsamcrc@gmail.com',
  international: 'internationaladmissions@amcrc.org',
}

const BASE = 'https://amcrc.org/assets/images'
export const IMG = {
  logo: `${BASE}/logo.svg`,
  campus: (n: number) => `${BASE}/campus/campus-${n}.jpg`,
  hospital: (n: number) => `${BASE}/hospital-${n}.jpg`,
  activity: (n: number) => `${BASE}/activity/big/${n}.jpg`,
  hostel: (n: number) => `${BASE}/gallery/big/big_${n}.jpg`,
  // Stand-in photography until AMCRC supplies its own
  heroSky: 'https://cdn.magicpatterns.com/patterns/generated-images/dc1c5fb4-3c24-47b1-92b5-a4868eb4bd66.jpg',
  lab: 'https://cdn.magicpatterns.com/patterns/generated-images/eed1036c-7c42-4398-aa61-a59383ef26a8.jpg',
  beach: 'https://cdn.magicpatterns.com/patterns/generated-images/08947675-eca6-4071-964a-5c3e166559d1.jpg',
  students: 'https://cdn.magicpatterns.com/patterns/generated-images/d7a4eed5-11a2-4cc5-afb8-098b7dcd13e3.jpg',
}

export type NavItem = { label: string; desc: string; route?: Route; href?: string; icon: string }
export type NavGroup = { label: string; route?: Route; items?: NavItem[] }

export const NAV: NavGroup[] = [
  { label: 'Home', route: 'home' },
  {
    label: 'About',
    items: [
      { label: 'Why AMC?', desc: 'Small classes, real clinical exposure', route: 'advantages', icon: 'sparkles' },
      { label: 'Mission & Vision', desc: 'What we train our doctors for', route: 'mission', icon: 'target' },
      { label: 'Administration', desc: 'The Dean and leadership team', route: 'admin', icon: 'users' },
      { label: 'Accreditations', desc: 'TEC, UTM, MCM, WHO and more', route: 'approval', icon: 'badge' },
      { label: 'The Campus', desc: 'Labs, library and grounds', route: 'campus', icon: 'building' },
    ],
  },
  {
    label: 'Academics',
    items: [
      { label: 'Curriculum', desc: '5 years · 10 semesters · 3 phases', route: 'curriculum', icon: 'book' },
      { label: 'Faculty', desc: 'Experienced, accessible teachers', route: 'faculty', icon: 'grad' },
    ],
  },
  {
    label: 'Admissions',
    items: [
      { label: 'Requirements', desc: 'Age, grades and English', route: 'requirements', icon: 'check' },
      { label: 'Process', desc: 'Six steps from application to seat', route: 'process', icon: 'steps' },
      { label: 'Fees', desc: 'Tuition, living and one-time costs', route: 'fees', icon: 'wallet' },
      { label: 'Refund Policy', desc: 'When fees can be returned', route: 'refund', icon: 'receipt' },
      { label: 'Application', desc: 'Apply for July or September', route: 'application', icon: 'file' },
      { label: 'FAQs on UG Medical Education', desc: 'High Commission of India', href: LINKS.faqs, icon: 'help' },
      { label: 'Indian Students', desc: 'amcrcadmissions.org', href: LINKS.indian, icon: 'globe' },
      { label: 'South African Students', desc: 'amcrcadmissions.org', href: LINKS.southAfrican, icon: 'globe' },
    ],
  },
  {
    label: 'Students',
    items: [
      { label: 'Living in Mauritius', desc: 'Climate, safety and culture', route: 'mauritius', icon: 'sun' },
      { label: 'Student Housing', desc: 'Hostels, timings and rules', route: 'housing', icon: 'home' },
      { label: 'Student Activities', desc: 'Life beyond grades', route: 'activity', icon: 'heart' },
      { label: 'Alumni', desc: 'amcrcalumni.com', href: LINKS.alumni, icon: 'users' },
    ],
  },
  { label: 'Contact', route: 'contact' },
]

export const HOSPITALS = [
  { name: 'SAJ Flacq Hospital', specialty: 'Multi-specialty teaching hospital', place: 'Flacq', img: 1 },
  { name: 'Subramania Bharathi Eye Hospital', specialty: 'Ophthalmology', place: 'Moka', img: 2 },
  { name: 'New ENT Hospital', specialty: 'Otorhinolaryngology', place: 'Vacoas', img: 3 },
  { name: "Poudre d'Or Chest Hospital", specialty: 'Chest & respiratory medicine', place: "Poudre d'Or", img: 4 },
  { name: 'Brown Sequard Psychiatry Hospital', specialty: 'Psychiatry', place: 'Beau Bassin-Rose Hill', img: 5 },
]

/* ---------- One-page mode ----------
   For now only the home page is published. Every internal link scrolls to the
   matching home section instead of opening another page. Set to false to bring
   the other pages back. */
export const SINGLE_PAGE = true

export const SECTION_OF: Partial<Record<Route, string>> = {
  advantages: 'why-amc', mission: 'why-amc', admin: 'why-amc', faculty: 'why-amc', curriculum: 'why-amc',
  approval: 'recognition',
  campus: 'campus', activity: 'campus', mauritius: 'campus',
  requirements: 'admissions', process: 'admissions', application: 'admissions',
  fees: 'fees', refund: 'fees', housing: 'fees',
  contact: 'contact',
}

/** `href` marks an item that opens its own page instead of scrolling the home page. */
export const ONE_PAGE_NAV: { label: string; id: string; href?: string; route?: Route }[] = [
  { label: 'About', id: 'about', href: '/about', route: 'about' },
  { label: 'Academics', id: 'curriculum', href: '/academics', route: 'academics' },
  { label: 'Admissions', id: 'admissions', href: '/admissions', route: 'admissions' },
  { label: 'Students', id: 'campus', href: '/students', route: 'students' },
  { label: 'FAQ', id: 'faq', href: '/faq', route: 'faq' },
  { label: 'Blog', id: 'blog', href: '/blog', route: 'blog' },
  { label: 'Contact', id: 'contact', href: '/contact', route: 'contact' },
]

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  // On another page (e.g. /about) the section lives on the home page: go there.
  if (!el) { window.location.assign(`/#${id}`); return }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: reduce ? 'auto' : 'smooth' })
}
