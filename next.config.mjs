/** @type {import('next').NextConfig} */

// Old amcrc.org page addresses → the page that now holds their content.
const MOVED = {
  about: ['mission', 'advantages', 'admin', 'approval', 'campus'],
  academics: ['curriculum', 'faculty'],
  admissions: ['requirements', 'process', 'fees', 'refund', 'application'],
  students: ['mauritius', 'housing', 'activity'],
  contact: ['contact'],
}

const nextConfig = {
  async redirects() {
    const pages = Object.entries(MOVED).flatMap(([to, olds]) =>
      olds.map((o) => ({ source: `/${o}.html`, destination: `/${to}`, permanent: false })),
    )
    // Anything else ending in .html (index.html …) lands on the home page.
    return [...pages, { source: '/:page([\\w-]+)\\.html', destination: '/', permanent: false }]
  },
}

export default nextConfig
