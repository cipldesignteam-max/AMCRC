// Every page of the site: its URL (kept from amcrc.org), title and meta description.
import type { Route } from './shared/amc/site'

const SUFFIX = ' | Anna Medical College, Mauritius'

export const PAGES: Record<Route, { file: string; title: string; description: string }> = {
  home: { file: 'index.html', title: 'Anna Medical College | MBBS in Mauritius', description: 'A 5-year MBBS programme in Mauritius, with small-group learning, dedicated faculty support and clinical training in government hospitals.' },
  advantages: { file: 'advantages.html', title: `Why AMC?${SUFFIX}`, description: 'Small classes, a good student-to-faculty ratio and clinical decision-making from the start, with training in Mauritian hospitals.' },
  mission: { file: 'mission.html', title: `Mission & Vision${SUFFIX}`, description: 'To achieve global standards in human development and excellence in education and healthcare.' },
  admin: { file: 'admin.html', title: `Administration${SUFFIX}`, description: 'AMC is run by experienced doctors and professionals, led by the Dean, Dr. Sivaprakasam Kuppu Rao.' },
  approval: { file: 'approval.html', title: `Accreditations & Recognition${SUFFIX}`, description: 'Authorised by the TEC, awarded by UTM, and listed by WHO, MCI / NMC, SAQA, ECFMG and GAME.' },
  campus: { file: 'campus.html', title: `The Campus${SUFFIX}`, description: 'A green campus in Montagne Blanche with labs, a 7,500+ book library and smart classrooms; clinical training at Flacq.' },
  curriculum: { file: 'curriculum.html', title: `MBBS Curriculum${SUFFIX}`, description: '5 years, 10 semesters and 3 phases: preclinical, paraclinical and clinical, followed by a rotating internship.' },
  faculty: { file: 'faculty.html', title: `Faculty${SUFFIX}`, description: 'Qualified, accessible faculty meeting the regulator’s staff-to-student ratio norms.' },
  requirements: { file: 'requirements.html', title: `Admission Requirements${SUFFIX}`, description: 'Age, A-Level points, other qualifying routes, English language scores and documents needed to apply.' },
  process: { file: 'process.html', title: `Admission Process${SUFFIX}`, description: 'Six steps from application to enrolment, with July and September intakes.' },
  fees: { file: 'fees.html', title: `Fees & Payments${SUFFIX}`, description: 'Tuition, living costs and one-time fees for Mauritian students, and links for international students.' },
  refund: { file: 'refund.html', title: `Refund Policy${SUFFIX}`, description: 'How and when fees can be refunded at Anna Medical College.' },
  application: { file: 'application.html', title: `Apply${SUFFIX}`, description: 'Start your MBBS application for the July or September intake.' },
  mauritius: { file: 'mauritius.html', title: `Living in Mauritius${SUFFIX}`, description: 'Climate, safety, language, culture and cost of living for students in Mauritius.' },
  housing: { file: 'housing.html', title: `Student Housing${SUFFIX}`, description: 'Triple-sharing, fully furnished hostels near campus, with timings and rules.' },
  activity: { file: 'activity.html', title: `Student Activities${SUFFIX}`, description: 'Student groups, service projects and life beyond grades at AMC.' },
  contact: { file: 'contact.html', title: `Contact${SUFFIX}`, description: 'Contact Anna Medical College admissions: Sans Souci Road, Montagne Blanche, Mauritius.' },
  styleguide: { file: 'style-guide.html', title: `Style Guide${SUFFIX}`, description: 'Design system for the Anna Medical College website.' },
}
