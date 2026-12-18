import type { Metadata } from 'next'
import App from './AdmissionsApp'

export const metadata: Metadata = {
  title: 'Admissions | Anna Medical College, Mauritius',
  description: 'MBBS admissions at Anna Medical College: eligibility, the admission process, fees, refund policy and application forms for the July and September intakes.',
  alternates: { canonical: 'https://amcrc.org/admissions' },
}

export default function Page() {
  return <App />
}
