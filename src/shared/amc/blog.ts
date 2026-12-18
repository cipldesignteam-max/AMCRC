/**
 * Guides for parents and students.
 * Guides with a `body` are written only from facts already published on the AMC site
 * (admissions, academics and student-life pages). Body lines starting with "## " are
 * section headings and "- " are list items.
 * The brief's three example guides have no text yet: they show a placeholder until AMC
 * supplies it. Set `date` when a guide is published.
 */
import { BookOpen, Calculator, ClipboardCheck, Clock, GraduationCap, Home, Scale, ShieldCheck, Stethoscope, Wallet } from 'lucide-react'
import { IMG } from './site'

export type Post = {
  slug: string
  tag: string
  icon: typeof Scale
  title: string
  summary: string
  img: string
  alt: string
  date?: string
  body?: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'how-grades-become-21-points',
    tag: 'Admissions',
    icon: Calculator,
    title: 'How A-level grades become the 21 points',
    summary: 'The grade scale AMC uses, worked through with examples, so you can check your child’s results in a minute.',
    img: IMG.campus(18),
    alt: 'AMC students in a lecture hall',
    body: [
      'To apply for the MBBS, a student needs three subjects passed at one sitting, two of them sciences, at A-level or equivalent. Together the three must be worth at least 21 points.',
      '## The scale',
      '- A+ (90–100 marks): 10 points',
      '- A (80–89): 9 points',
      '- B (70–79): 8 points',
      '- C (60–69): 7 points',
      '- D (50–59): 6 points',
      '- E (40–49): 4 points',
      '## Three quick examples',
      '- C, C, C: 7 + 7 + 7 = 21 points. Enough.',
      '- B, C, D: 8 + 7 + 6 = 21 points. Enough.',
      '- C, D, D: 7 + 6 + 6 = 19 points. Two short.',
      '## The other two checks',
      'Your child must be at least 17 on or before 31 December of the year they join. They also need English at the required level: IELTS 7.0 or above, TOEFL 550 (paper) or 79 (internet), or an O-level English credit with AS-level General Paper.',
      'Students from India can apply with an equivalent qualification, such as 10+2 Higher Secondary or ISC with Physics, Chemistry, Biology and English. The full list is on the admissions page.',
    ],
  },
  {
    slug: 'six-steps-application-to-enrolment',
    tag: 'Admissions',
    icon: ClipboardCheck,
    title: 'From application to enrolment, in six steps',
    summary: 'What happens after you apply, who decides, and the deadlines for the July and September intakes.',
    img: IMG.campus(1),
    alt: 'The AMC campus building',
    body: [
      'AMC has two intakes a year. For July, apply by the last working day of June. For September, apply by the last working day of August.',
      '## 1. Scrutiny of information',
      'The Admissions Committee reviews high-school courses, grades in the graduating examination and overall suitability, and asks for any further documents.',
      '## 2. Short-listing',
      'Short-listed applicants are told the date and time of a personal interview. AMC helps students from outside Mauritius with visa arrangements.',
      '## 3. Personal interview',
      'The interview is held by the Admissions Committee in English, in an informal atmosphere. The Committee then makes its recommendation to the Dean.',
      '## 4. Dean’s approval',
      'The Dean finalises admissions, and the Dean’s decision is final.',
      '## 5. Medical fitness',
      'Admitted students submit a medical fitness certificate soon after registering on the university rolls.',
      '## 6. Enrolment',
      'Selected candidates enrol within the time given in their selection notice, with payment of the prescribed fees.',
      'Indian and South African students can apply online. Everyone else can download the forms from the admissions page and send the originals by post.',
    ],
  },
  {
    slug: 'what-an-mbbs-at-amc-costs',
    tag: 'Fees',
    icon: Wallet,
    title: 'What an MBBS at AMC costs a family',
    summary: 'Tuition, monthly living costs, the deposit and what comes back if a student withdraws, as published for Mauritian students.',
    img: IMG.campus(22),
    alt: 'AMC students in the auditorium',
    body: [
      'These are the fees AMC publishes for Mauritian students, in Mauritian rupees (MUR). The schedule for international students is [to be confirmed by AMC]; the admissions team can share the current fees for your country.',
      '## Tuition',
      'Tuition is MUR 161,000 per term, paid annually. There are two terms a year, so ten terms across the five years. It includes examination and affiliation fees, registration charges, and lab and ICT charges.',
      '## Living costs, per month, paid in advance',
      '- Accommodation: MUR 7,000, subject to availability',
      '- Food in the hostel mess: MUR 5,000',
      '- Transport: MUR 4,000, mandatory for all',
      'Together that is MUR 16,000 a month.',
      '## Deposit and other charges',
      'Caution money of MUR 100,000 is paid at admission and refunded once all dues are cleared at the end of the course. A resit costs MUR 3,000 per subject.',
      '## If a student withdraws',
      '- Before classes start: tuition is refunded, less USD 2,000.',
      '- Within the first month of classes: the first instalment is not refunded.',
      '- After the first month: the entire fees under the agreed payment plan are payable, except the hostel fee.',
      'Claims are made in writing at the registration office with the original fee receipt. A financial agreement on the payment plan is signed with each student at admission.',
    ],
  },
  {
    slug: 'inside-the-amc-hostels',
    tag: 'Student life',
    icon: Home,
    title: 'Inside the AMC hostels: the rules parents can rely on',
    summary: 'Rooms, meals, security, curfew times and the house rules every student signs up to.',
    img: IMG.hostel(1),
    alt: 'An AMC hostel building',
    body: [
      'Every student lives in an AMC hostel for the first two semesters, unless given exceptional permission. The hostels have furnished triple rooms, a mess and 24-hour security.',
      '## Curfew',
      '- Weekdays: back by 7:00 pm',
      '- Weekends: back by 7:30 pm',
      '- No one leaves before 6:00 am',
      '## House rules',
      '- No smoking or alcohol in rooms or on the premises.',
      '- Parents and relatives may not stay in the hostel.',
      '- Visitors meet students only in the visitors’ area, with the warden’s permission.',
      '- Wardens may inspect rooms. Students are liable for any damage to fittings and furniture.',
      '- Electrical appliances for personal use are not allowed.',
      '- Students stay out of the hostel during class hours unless the warden gives written permission.',
      'Accommodation costs MUR 7,000 a month and food in the mess MUR 5,000, both paid in advance. An application form for hostel accommodation is among the admission forms.',
    ],
  },
  {
    slug: 'mbbs-five-years-three-phases',
    tag: 'Course',
    icon: BookOpen,
    title: 'Five years, three phases: the MBBS explained',
    summary: 'What your child studies each year, the professional exams that close each phase, and the internship that follows.',
    img: IMG.campus(17),
    alt: 'Faculty teaching anatomy at AMC',
    body: [
      'The MBBS at AMC runs for five years, in ten semesters of six months each. It moves through three phases, and each ends with a university examination. The syllabus is broadly based on HEC guidelines.',
      '## Phase I: Pre-clinical (semesters 1–2)',
      'Anatomy, Physiology and Biochemistry. The phase ends with the I MBBS exam, and students pass every subject, practical and theory, before moving on.',
      '## Phase II: Para-clinical (semesters 3–5)',
      'Pharmacology, Microbiology, Pathology and Forensic Medicine, ending with the II MBBS exam.',
      '## Phase III: Clinical (semesters 6–10)',
      'General Medicine, General Surgery, Obstetrics & Gynaecology, Pediatrics, Orthopedics, Ophthalmology, Otorhinolaryngology and Community Medicine. Passing every clinical subject completes the course and the degree is awarded.',
      '## After the five years',
      'A compulsory rotating internship follows the degree. For Indian students, AMC provides one year of internship in Mauritius, as the NMC requires.',
    ],
  },
  {
    slug: 'where-amc-students-train',
    tag: 'Clinical',
    icon: Stethoscope,
    title: 'Where students train: the five associated hospitals',
    summary: 'The hospitals across Mauritius where AMC students gain clinical experience, and what each one specialises in.',
    img: IMG.hospital(2),
    alt: 'An associated hospital in Mauritius',
    body: [
      'Students begin at the Montagne Blanche campus for the pre-clinical and para-clinical years, then train on the wards. Clinical training takes place across five associated hospitals.',
      '## The hospitals',
      '- SAJ Flacq Hospital, Flacq: the multi-specialty teaching hospital',
      '- Subramania Bharathi Eye Hospital, Moka: ophthalmology',
      '- New ENT Hospital, Vacoas: otorhinolaryngology',
      '- Poudre d’Or Chest Hospital, Poudre d’Or: chest and respiratory medicine',
      '- Brown Sequard Psychiatry Hospital, Beau Bassin-Rose Hill: psychiatry',
      'Organised transport runs between the campus and Flacq for hostel students.',
    ],
  },
  {
    slug: 'mbbs-mauritius-vs-russia',
    tag: 'Compare',
    icon: Scale,
    title: 'MBBS in Mauritius vs Russia',
    summary: 'How the two compare on cost, teaching language, internship and student life.',
    img: IMG.beach,
    alt: 'The Mauritius coastline',
  },
  {
    slug: 'nmc-rules-foreign-mbbs',
    tag: 'Recognition',
    icon: ShieldCheck,
    title: 'NMC rules for foreign MBBS',
    summary: 'What the NMC asks of Indian students who study medicine abroad.',
    img: IMG.hospital(1),
    alt: 'SAJ Flacq Hospital',
  },
  {
    slug: 'fmge-next-prep-from-year-one',
    tag: 'Exams',
    icon: GraduationCap,
    title: 'FMGE / NExT prep from year one',
    summary: 'How preparation for the licensing exam runs alongside the course.',
    img: IMG.campus(15),
    alt: 'AMC students in a classroom',
  },
]

export const TAGS = ['All', ...Array.from(new Set(POSTS.map((p) => p.tag)))]
export const postHref = (p: Post) => `/blog/${p.slug}`
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
export const PendingIcon = Clock
