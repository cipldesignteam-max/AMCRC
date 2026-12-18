import type { Metadata } from 'next'
import App from './AcademicsApp'

export const metadata: Metadata = {
  title: 'Academics | Anna Medical College, Mauritius',
  description: 'The 5-year MBBS at Anna Medical College: 10 semesters in pre-clinical, para-clinical and clinical phases, the rotating internship, programme documents and faculty.',
  alternates: { canonical: 'https://amcrc.org/academics' },
}

export default function Page() {
  return <App />
}
