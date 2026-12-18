import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { Container, EASE, Photo, SectionLabel } from '../../shared/amc/ui'
import { CREST } from '../../shared/amc/SiteShell'
import { H2 } from './Heading'

import { POSTS, postHref } from '../../shared/amc/blog'

export function Blog() {
  const reduce = !!useReducedMotion()

  return (
    <section id="blog" aria-labelledby="blog-title" className="relative scroll-mt-24 overflow-hidden bg-white py-16 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-white via-[#F4F8FF] to-[#EAF3FF]" />
      <Container className="relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <SectionLabel>Blog</SectionLabel>
          <H2 id="blog-title" className="mt-3">
            Guides for <em className="bg-gradient-to-r from-[#1C74EC] to-[#27B6F7] bg-clip-text pr-[0.06em] text-transparent">MBBS aspirants</em>
          </H2>
          <a href="/blog" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline">All guides <ArrowRight className="size-4" /></a>
        </motion.div>

        <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 pt-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:mt-12 lg:gap-6 [&::-webkit-scrollbar]:hidden">
          {POSTS.slice(0, 3).map((p, i) => {
            const body = (
              <>
                {/* Photo: unveils on scroll, zooms on hover */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-surface"
                >
                  <Photo src={p.img} alt={p.alt} className="size-full scale-[1.02] transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white ring-1 ring-white/30 backdrop-blur-md">
                    Guide {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-pale px-2.5 py-1 text-xs sm:px-3 font-semibold text-brand">
                      <p.icon className="size-3.5" strokeWidth={2} /> {p.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FF] px-2.5 py-1 text-xs sm:px-3 font-semibold text-[#4B4FB8]">
                      <Clock className="size-3.5" strokeWidth={2} /> {p.body?.length ? 'Guide' : 'Coming soon'}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-brand lg:text-[22px]">{p.title}</h3>
                  <p className="mb-5 mt-2 text-[15px] leading-relaxed text-body">{p.summary}</p>

                  {/* Byline */}
                  <div className="mt-auto flex items-center gap-3 border-t border-line pt-4">
                    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-sky-pale">
                      <img src={CREST} alt="" className="size-full object-contain p-0.5" />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-sm font-semibold text-ink">Anna Medical College</span>
                      <span className="mt-0.5 block text-xs text-muted">{p.date ? `Updated on ${p.date}` : p.body?.length ? 'Guide for parents' : 'Publishing soon'}</span>
                    </span>
                    <span aria-hidden className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-line sm:flex text-ink transition-all duration-300 ease-out group-hover:rotate-45 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#1C74EC] group-hover:to-[#27B6F7] group-hover:text-white">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
              </>
            )
            const cls =
              'group relative flex h-full flex-col rounded-[22px] border border-line bg-white p-3 shadow-[0_1px_2px_rgba(11,18,56,0.04)] transition-[box-shadow,transform,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-[#BFDCFB] hover:shadow-[0_30px_60px_-28px_rgba(28,116,236,0.45)]'
            return (
              <motion.li
                key={p.title}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.05 + i * 0.1 }}
                className="w-[86%] shrink-0 snap-center sm:w-[60%] md:w-auto"
              >
                <a href={postHref(p)} className={cls}>{body}</a>
              </motion.li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
