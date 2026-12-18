import type { Metadata } from 'next'
import { FAQ_SCHEMA } from '../../shared/amc/faq'
import App from './FaqApp'

export const metadata: Metadata = {
  title: 'Frequently asked questions | Anna Medical College, Mauritius',
  description: 'Answers on eligibility, NMC recognition, the MBBS course, fees, hostels and visas at Anna Medical College, Mauritius.',
  alternates: { canonical: 'https://amcrc.org/faq' },
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <App />
    </>
  )
}
