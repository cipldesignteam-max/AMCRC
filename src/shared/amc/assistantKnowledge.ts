// What the AMC assistant knows. Every answer restates information already
// published on this site (fees, requirements, curriculum, hospitals, contacts).
// Nothing here is invented: if a question is not covered, the assistant says so
// and points to the admissions team.

import { CONTACT, LINKS, type Route } from './site'

export type Action = { label: string; route?: Route; href?: string }
export type Reply = { text: string; actions?: Action[] }

type Topic = { keys: string[]; reply: Reply }

const TOPICS: Topic[] = [
  {
    keys: ['fee', 'fees', 'cost', 'tuition', 'price', 'pay', 'payment', 'expensive', 'mur', 'money', 'afford'],
    reply: {
      text:
        'Tuition is MUR 161,000 per term. There are 2 terms a year, paid annually, and 10 terms in total. Tuition covers examination and affiliation fees, registration, and laboratory & ICT.\n\nLiving costs are MUR 16,000 a month, payable in advance: accommodation MUR 7,000, food MUR 5,000 and transport MUR 4,000 (required).\n\nThere is also a refundable caution money deposit of MUR 100,000, and a resit fee of MUR 3,000 per subject.',
      actions: [{ label: 'Full fee table', route: 'fees' }, { label: 'Refund policy', route: 'refund' }],
    },
  },
  {
    keys: ['hostel', 'housing', 'accommodation', 'stay', 'room', 'live', 'living', 'food', 'transport', 'bus'],
    reply: {
      text:
        'Hostel stay is compulsory for the first two semesters, unless an exception is granted at the institution’s discretion.\n\nAccommodation is MUR 7,000 a month, food MUR 5,000 and transport MUR 4,000 (required). Organised transport runs between the campus and Flacq for hostel students.',
      actions: [{ label: 'Student housing', route: 'housing' }],
    },
  },
  {
    keys: ['eligib', 'requirement', 'qualif', 'a-level', 'alevel', 'level', '10+2', 'isc', 'grade', 'marks', 'points', 'science', 'biology', 'criteria'],
    reply: {
      text:
        'You need 3 A-Level passes at one sitting, including 2 science subjects, totalling at least 21 points; or 10+2 / ISC with Physics, Chemistry, Biology and English; or one of the other listed qualifying routes.\n\nYou must also be at least 17 years old by 31 December of the year of admission.',
      actions: [{ label: 'Entry requirements', route: 'requirements' }],
    },
  },
  {
    keys: ['age', 'old', 'minimum age', 'years old'],
    reply: { text: 'You must be at least 17 years old by 31 December of the year of admission.', actions: [{ label: 'Entry requirements', route: 'requirements' }] },
  },
  {
    keys: ['english', 'ielts', 'toefl', 'language'],
    reply: {
      text: 'If you do not meet the O-Level / AS-Level route, you need IELTS 7.0, or TOEFL 550 (paper-based) / 79 (internet-based). Teaching is in English.',
      actions: [{ label: 'Entry requirements', route: 'requirements' }],
    },
  },
  {
    keys: ['intake', 'deadline', 'when', 'start', 'july', 'september', 'date', 'session', 'open'],
    reply: {
      text: 'There are two intakes a year:\n• July: apply by the last working day of June\n• September: apply by the last working day of August',
      actions: [{ label: 'Apply now', route: 'application' }],
    },
  },
  {
    keys: ['apply', 'application', 'admission', 'process', 'interview', 'enrol', 'enroll', 'steps', 'how to join', 'join'],
    reply: {
      text:
        'Admission has three stages:\n1. Apply & review: submit your application; the Admissions Committee reviews your grades and suitability.\n2. Interview: shortlisted candidates have an informal interview in English.\n3. Approve & enrol: the Dean finalises admission; you submit your medical fitness certificate and pay fees by the deadline.',
      actions: [{ label: 'Start application', route: 'application' }, { label: 'Admission process', route: 'process' }],
    },
  },
  {
    keys: ['visa', 'passport', 'international', 'abroad', 'foreign'],
    reply: {
      text: 'Yes, AMC helps students from outside Mauritius with their visas. International students can also find country-specific guidance on amcrcadmissions.org.',
      actions: [{ label: 'Indian students', href: LINKS.indian }, { label: 'South African students', href: LINKS.southAfrican }],
    },
  },
  {
    keys: ['internship', 'nmc', 'india', 'indian', 'fmge', 'next'],
    reply: {
      text: 'AMC provides one year of internship in Mauritius for Indian students, as required by the NMC. Graduates are eligible to sit FMGE / NEXT.',
      actions: [{ label: 'Read the NMC letter', href: LINKS.internshipLetter }, { label: 'Indian students', href: LINKS.indian }],
    },
  },
  {
    keys: ['exam', 'usmle', 'mrcp', 'lmcc', 'licens', 'practise', 'practice', 'career', 'after'],
    reply: { text: 'Graduates are eligible to sit licensing exams including USMLE, LMCC, MRCP and FMGE / NEXT.', actions: [{ label: 'Accreditations', route: 'approval' }] },
  },
  {
    keys: ['course', 'curriculum', 'syllabus', 'duration', 'semester', 'year', 'years', 'subject', 'phase', 'mbbs', 'programme', 'program'],
    reply: {
      text:
        'The MBBS runs for 5 years across 10 semesters in three phases:\n• Preclinical (2 semesters): Anatomy, Physiology, Biochemistry\n• Paraclinical (3 semesters): Pharmacology, Microbiology, Pathology, Forensic Medicine\n• Clinical (5 semesters): Medicine, Surgery, OBG, Paediatrics and more',
      actions: [{ label: 'Curriculum', route: 'curriculum' }],
    },
  },
  {
    keys: ['hospital', 'clinical', 'training', 'flacq', 'ward', 'rotation', 'patient'],
    reply: {
      text:
        'Clinical training takes place in Mauritius government hospitals, led by the multi-specialty teaching hospital at Flacq:\n• SAJ Flacq Hospital (Flacq)\n• Subramania Bharathi Eye Hospital (Moka)\n• New ENT Hospital (Vacoas)\n• Poudre d’Or Chest Hospital\n• Brown Sequard Psychiatry Hospital (Beau Bassin-Rose Hill)',
      actions: [{ label: 'Why AMC', route: 'advantages' }],
    },
  },
  {
    keys: ['recogn', 'accredit', 'approv', 'who', 'wdoms', 'tec', 'utm', 'degree', 'valid', 'mci', 'saqa', 'ecfmg'],
    reply: {
      text:
        'AMC was authorised by the Tertiary Education Commission (TEC) of Mauritius to run the MBBS from 8 February 2012. The degree is awarded by the University of Technology, Mauritius. AMC is listed in the WHO World Directory of Medical Schools and recognised by bodies including MCI / NMC, SAQA, ECFMG and GAME.',
      actions: [{ label: 'Accreditations', route: 'approval' }],
    },
  },
  {
    keys: ['refund', 'caution', 'deposit', 'withdraw'],
    reply: { text: 'The MUR 100,000 caution money is refundable on completion, after all dues are cleared.', actions: [{ label: 'Refund policy', route: 'refund' }] },
  },
  {
    keys: ['class', 'small', 'faculty', 'teacher', 'professor', 'ratio', 'tutor', 'why'],
    reply: {
      text:
        'Small lectures and labs mean more personal attention, with accessible faculty on first-name terms. An end-of-term programme covers frequently tested concepts, with individual tutors, and clinical decision-making is developed from the start.',
      actions: [{ label: 'Why AMC', route: 'advantages' }, { label: 'Faculty', route: 'faculty' }],
    },
  },
  {
    keys: ['campus', 'library', 'lab', 'where', 'location', 'address', 'montagne', 'blanche'],
    reply: {
      text: `The campus is at ${CONTACT.address}. The library holds 7,500+ medical books, with a large reading hall and an e-library.`,
      actions: [{ label: 'The campus', route: 'campus' }],
    },
  },
  {
    keys: ['contact', 'phone', 'call', 'email', 'mail', 'talk', 'speak', 'human', 'person', 'reach', 'whatsapp'],
    reply: {
      text: `You can reach the admissions team on ${CONTACT.phones.join(' or ')}, or email ${CONTACT.admissions}. International students can write to ${CONTACT.international}.`,
      actions: [{ label: 'Contact page', route: 'contact' }],
    },
  },
]

const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening)|namaste|hola)\b/i
const THANKS = /\b(thanks|thank you|thx|great|ok|okay|cool)\b/i

export function answer(question: string): Reply {
  const q = question.toLowerCase()
  if (GREETING.test(q.trim()) && q.length < 30) {
    return { text: 'Hello! I can help with fees, eligibility, intakes, the curriculum, hostels, clinical training and how to apply. What would you like to know?' }
  }
  let best: Topic | null = null
  let score = 0
  for (const t of TOPICS) {
    const s = t.keys.reduce((n, k) => n + (q.includes(k) ? k.length : 0), 0)
    if (s > score) { score = s; best = t }
  }
  if (best && score >= 3) return best.reply
  if (THANKS.test(q)) return { text: 'Happy to help. Anything else you would like to know about studying MBBS at AMC?' }
  return {
    text: `I don’t have a published answer for that yet. The admissions team can help: call ${CONTACT.phones[0]} or email ${CONTACT.admissions}.`,
    actions: [{ label: 'Contact admissions', route: 'contact' }],
  }
}

export const STARTERS = [
  'How much are the fees?',
  'Am I eligible?',
  'When are the intakes?',
  'Is the degree recognised?',
  'Where is clinical training?',
  'Is hostel compulsory?',
]
