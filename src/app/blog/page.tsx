import type { Metadata } from 'next'
import App from './BlogApp'

export const metadata: Metadata = {
  title: 'Blog: guides for MBBS aspirants | Anna Medical College, Mauritius',
  description: 'Guides for parents and students considering an MBBS in Mauritius: comparisons, NMC recognition and licensing-exam preparation.',
  alternates: { canonical: 'https://amcrc.org/blog' },
}

export default function Page() {
  return <App />
}
