import type { Metadata } from 'next'
import AboutApp from './AboutApp'

export const metadata: Metadata = {
  title: 'About us | Anna Medical College, Mauritius',
  description:
    'Mission and vision, why AMC, administration, accreditations and campus life at Anna Medical College, Montagne Blanche, Mauritius. Authorised by the TEC since 2012; MBBS awarded by the University of Technology, Mauritius.',
  alternates: { canonical: 'https://amcrc.org/about' },
}

export default function Page() {
  return <AboutApp />
}
