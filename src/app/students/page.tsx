import type { Metadata } from 'next'
import App from './StudentsApp'

export const metadata: Metadata = {
  title: 'Student life | Anna Medical College, Mauritius',
  description: 'Student life at Anna Medical College: living in Mauritius, hostels and house rules, student activities and the alumni network.',
  alternates: { canonical: 'https://amcrc.org/students' },
}

export default function Page() {
  return <App />
}
