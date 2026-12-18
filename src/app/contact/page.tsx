import type { Metadata } from 'next'
import App from './ContactApp'

export const metadata: Metadata = {
  title: 'Contact us | Anna Medical College, Mauritius',
  description: 'Contact Anna Medical College, Montagne Blanche, Mauritius: phone, email, admissions office and authorised admission centres in India.',
  alternates: { canonical: 'https://amcrc.org/contact' },
}

export default function Page() {
  return <App />
}
