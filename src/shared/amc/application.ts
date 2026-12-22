/** The eligibility application: options, documents and rules, shared by the page and the API route. */

/** Where students apply from, with the phone code to start with. */
export const COUNTRIES: { name: string; code: string }[] = [
  { name: 'India', code: '+91' },
  { name: 'South Africa', code: '+27' },
  { name: 'Middle East', code: '+971' },
]

export const CODES: { name: string; code: string }[] = [
  { name: 'India', code: '+91' },
  { name: 'South Africa', code: '+27' },
  { name: 'UAE', code: '+971' },
  { name: 'Saudi Arabia', code: '+966' },
  { name: 'Qatar', code: '+974' },
  { name: 'Oman', code: '+968' },
  { name: 'Kuwait', code: '+965' },
  { name: 'Bahrain', code: '+973' },
  { name: 'Mauritius', code: '+230' },
]

export const OFFICES = ['Chennai', 'Bengaluru', 'New Delhi', 'Hyderabad', 'Mumbai', 'Mauritius (college campus)']

export type Values = {
  country: string
  name: string; dob: string; code: string; mobile: string; email: string; city: string
  neet: '' | 'yes' | 'no'; neetYear: string; neetPassed: '' | 'yes' | 'no'; digilocker: '' | 'yes' | 'no'
  office: string; consent: boolean
}
export type Errors = Partial<Record<keyof Values, string>>

export const BLANK: Values = {
  country: '', name: '', dob: '', code: '+91', mobile: '', email: '', city: '',
  neet: '', neetYear: '', neetPassed: '', digilocker: '', office: '', consent: false,
}

export type DocId = 'tenth' | 'twelfth' | 'neet' | 'aadhaar' | 'passport' | 'tc' | 'conduct'
export type Doc = { id: DocId; label: string; note: string; required: boolean }

export const isIndian = (v: Pick<Values, 'country'>) => v.country === 'India'

/** Which documents this student is asked for. */
export function docsFor(v: Pick<Values, 'country' | 'neet'>): Doc[] {
  const india = isIndian(v)
  const all: (Doc | false)[] = [
    { id: 'tenth', label: '10th certificate', note: 'Or equivalent', required: true },
    { id: 'twelfth', label: '12th certificate', note: 'Or equivalent', required: true },
    india && v.neet === 'yes' && { id: 'neet', label: 'NEET certificate', note: 'Your NEET score card', required: true },
    india && { id: 'aadhaar', label: 'Aadhaar card', note: 'Front and back', required: true },
    { id: 'passport', label: 'Passport', note: 'Photo page', required: true },
    { id: 'tc', label: 'Transfer certificate (TC)', note: 'Photocopy', required: false },
    { id: 'conduct', label: 'Code of conduct', note: 'Photocopy', required: false },
  ]
  return all.filter((d): d is Doc => !!d)
}

/** All documents together. The host refuses requests above 4.5 MB, so this leaves some room. */
export const MAX_TOTAL = 4 * 1024 * 1024

export type Step = 'details' | 'neet' | 'documents' | 'review'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateStep(step: Step, v: Values): Errors {
  const e: Errors = {}
  if (step === 'details') {
    if (!COUNTRIES.some((c) => c.name === v.country)) e.country = 'Choose the student’s country of origin.'
    if (v.name.trim().length < 2) e.name = 'Enter the student’s full name.'
    const d = new Date(`${v.dob}T00:00:00Z`)
    if (!v.dob) e.dob = 'Enter the date of birth.'
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.dob) || isNaN(d.getTime()) || d.getUTCFullYear() < 1950 || d.getTime() > Date.now()) e.dob = 'Enter a valid date of birth.'
    const digits = v.mobile.replace(/\D/g, '')
    if (!digits || !CODES.some((c) => c.code === v.code)) e.mobile = 'Enter a mobile number.'
    else if (digits.length < 7 || digits.length > 15) e.mobile = 'Enter a valid mobile number.'
    if (!v.email.trim()) e.email = 'Enter an email address.'
    else if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address.'
    if (!v.city.trim()) e.city = 'Enter your city.'
  }
  if (step === 'neet' && isIndian(v)) {
    if (!v.neet) e.neet = 'Tell us if the student has appeared for NEET.'
    if (v.neet === 'yes' && !/^20\d{2}$/.test(v.neetYear)) e.neetYear = 'Choose the year.'
    if (v.neet === 'yes' && !v.neetPassed) e.neetPassed = 'Tell us if the student passed.'
    if (!v.digilocker) e.digilocker = 'Choose yes or no.'
  }
  if (step === 'review') {
    if (!OFFICES.includes(v.office)) e.office = 'Choose the nearest admission office.'
    if (v.consent !== true) e.consent = 'Please tick this box to submit.'
  }
  return e
}
