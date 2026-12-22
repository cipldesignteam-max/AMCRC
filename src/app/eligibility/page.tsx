import type { Metadata } from 'next'
import App from './EligibilityApp'

export const metadata: Metadata = {
  title: 'Check your eligibility | Anna Medical College, Mauritius',
  description: 'Check eligibility and apply for the MBBS at Anna Medical College, Mauritius: student details, NEET, documents and your nearest admission office.',
  alternates: { canonical: 'https://amcrc.org/eligibility' },
}

export default function Page() {
  return <App />
}
