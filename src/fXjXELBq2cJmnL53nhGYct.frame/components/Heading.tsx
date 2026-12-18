import React from 'react'

/**
 * A section heading written once in the page (no duplicate copy for animation),
 * styled like the site's other H2s. Wrap a phrase in <em> for the italic accent.
 */
export function H2({ children, id, className = '', light = false }: { children: React.ReactNode; id?: string; className?: string; light?: boolean }) {
  return (
    <h2
      id={id}
      className={`text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-balance sm:text-4xl lg:text-[44px] [&_em]:font-serif [&_em]:font-medium [&_em]:italic [&_em]:tracking-normal ${light ? 'text-white' : 'text-ink'} ${className}`}
    >
      {children}
    </h2>
  )
}
