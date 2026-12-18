import type { Metadata, Viewport } from 'next'
import { Urbanist } from 'next/font/google'
import '../eTvan9B6C44HmzG3fGMx2c.prototype/index.css'

// The site's typeface, self-hosted by Next.js (a CSS @import of Google Fonts is not loaded under Next).
const urbanist = Urbanist({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-urbanist', display: 'swap' })

const SITE = 'https://amcrc.org'
const TITLE = 'Anna Medical College | MBBS in Mauritius'
const DESCRIPTION =
  'A 5-year MBBS programme in Mauritius, with small-group learning, dedicated faculty support and clinical training in government hospitals.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  icons: { icon: '/brand/amc-emblem.png' },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: 'A 5-year MBBS programme in Mauritius, with small-group learning and clinical training in government hospitals.',
    images: ['https://amcrc.org/assets/images/campus/campus-1.jpg'],
  },
}

export const viewport: Viewport = { themeColor: '#0E1446' }

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Anna Medical College',
  url: SITE,
  logo: `${SITE}/assets/images/logo.svg`,
  telephone: '+230 437 2630',
  email: 'admissionsamcrc@gmail.com',
  address: { '@type': 'PostalAddress', streetAddress: 'Sans Souci Road', addressLocality: 'Montagne Blanche', addressCountry: 'MU' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={urbanist.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
