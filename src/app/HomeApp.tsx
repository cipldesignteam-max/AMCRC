'use client'
// The one-page home: every in-page link scrolls to its section instead of changing page.
import React, { useEffect } from 'react'
import Home from '../fXjXELBq2cJmnL53nhGYct.frame'
import { SECTION_OF, scrollToSection, type Route } from '../shared/amc/site'

export default function HomeApp() {
  // Arriving from another page with /#section: scroll there once the page has laid out.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const t = window.setTimeout(() => scrollToSection(id), 350)
    return () => window.clearTimeout(t)
  }, [])
  const navigate = (r: Route) => {
    const id = SECTION_OF[r]
    if (id) scrollToSection(id)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return <Home onNavigate={navigate} />
}
