/** Frequently asked questions, shared by the home section and /faq. Answers in [brackets] await confirmation. */

export type QA = { q: string; a: string }

export const GROUPS: { name: string; items: QA[] }[] = [
  { name: 'Eligibility & admission', items: [
    { q: 'What is the minimum age?', a: 'At least 17 years old by 31 December of the year of admission.' },
    { q: 'What qualifications do I need?', a: '3 A-Level passes at one sitting, including 2 science subjects, totalling at least 21 points; or 10+2 / ISC with Physics, Chemistry, Biology and English; or one of the other listed qualifying routes.' },
    { q: 'Is NEET required for Indian students?', a: 'Yes. Indian students who plan to practise in India after a foreign MBBS need to qualify NEET-UG, as the NMC requires.' },
    { q: 'What English score is required?', a: 'If you do not meet the O-Level / AS-Level route: IELTS 7.0, or TOEFL 550 (paper-based) / 79 (internet-based).' },
    { q: 'When are the intakes?', a: 'July (apply by the last working day of June) and September (apply by the last working day of August).' },
  ] },
  { name: 'Recognition & NMC', items: [
    { q: 'Is the college recognised?', a: 'The college was authorised by the Tertiary Education Commission of Mauritius in 2012. The degree is awarded by the University of Technology, Mauritius, and the college is listed in the WHO World Directory of Medical Schools.' },
    { q: 'Is the internship accepted by the NMC?', a: 'The college provides one year of internship in Mauritius for Indian students, as the NMC requires. The NMC letter is linked on this page.' },
    { q: 'Can I practise in India after graduating?', a: 'Graduates are eligible to sit FMGE / NExT, the licensing exam for practising in India.' },
    { q: 'Which other bodies recognise the college?', a: 'Bodies including the Medical Council of Mauritius, ECFMG, SAQA and GAME.' },
  ] },
  { name: 'Course & exams', items: [
    { q: 'How long is the MBBS?', a: '5 years across 10 semesters: pre-clinical (2 semesters), para-clinical (3) and clinical (5).' },
    { q: 'Is the course taught in English?', a: 'Yes. All teaching is in English.' },
    { q: 'Which licensing exams can graduates take?', a: 'Graduates are eligible to sit USMLE, LMCC, MRCP and FMGE / NExT.' },
    { q: 'Is there help preparing for exams?', a: 'Yes. An end-of-term programme covers frequently tested concepts, with individual tutors.' },
  ] },
  { name: 'Fees & finance', items: [
    { q: 'How much are the fees?', a: 'Fees depend on your intake. Speak to a counsellor and they will share the exact fee for your intake.' },
    { q: 'Is there a refundable deposit?', a: 'Yes. Caution money is refundable on completion, after all dues are cleared.' },
    { q: 'Is there a payment plan?', a: 'A financial agreement covering your payment plan is signed at admission.' },
  ] },
  { name: 'Hostel & life', items: [
    { q: 'Is hostel stay compulsory?', a: 'Yes, for the first two semesters, unless an exception is granted at the institution’s discretion.' },
    { q: 'Is transport provided to the hospitals?', a: 'Organised transport runs between the campus and Flacq for hostel students.' },
    { q: 'Is Indian food available?', a: '[Answer to confirm with the college.]' },
    { q: 'What facilities does the campus have?', a: 'Pre-clinical labs, classrooms, an auditorium and a library with 7,500+ medical books, a large reading hall and an e-library.' },
  ] },
  { name: 'Visa & travel', items: [
    { q: 'Does the college help with visas?', a: 'Yes. The college helps students from outside Mauritius with their visas.' },
    { q: 'Where is the campus?', a: 'Sans Souci Road, Montagne Blanche, Mauritius.' },
    { q: 'How do I travel to Mauritius from India?', a: '[Answer to confirm with the college.]' },
  ] },
]

export const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: GROUPS.flatMap((x) => x.items).filter((x) => !x.a.includes('[')).map((x) => ({
    '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a },
  })),
}
