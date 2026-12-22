'use client'
/**
 * Blog listing: every guide for parents and students, filterable by topic.
 * Article text is not written yet; cards say "Publishing soon" until a date is set.
 */
import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'

import { CREST } from '../../shared/amc/SiteShell'
import { Container, EASE, Photo, GRAD, GRAD_LIGHT } from '../../shared/amc/ui'
import { CONTACT, IMG } from '../../shared/amc/site'
import { POSTS, TAGS, postHref, type Post } from '../../shared/amc/blog'
import { InnerPage, PageHero, Rise, SplitHead } from '../_ui/editorial'

const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`

export function Byline({ post, light = false }: { post: Post; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line">
        <img src={CREST} alt="" className="size-full object-contain p-0.5" />
      </span>
      <span className="leading-tight">
        <span className={`block text-[13px] font-semibold ${light ? 'text-white' : 'text-ink'}`}>Anna Medical College</span>
        <span className={`block text-[12px] font-medium ${light ? 'text-white/60' : 'text-body'}`}>{post.date ? `Updated ${post.date}` : post.body?.length ? `${Math.max(1, Math.round(post.body.join(' ').split(/\s+/).length / 200))} min read` : 'Publishing soon'}</span>
      </span>
    </span>
  )
}

export function TagChip({ post, light = false }: { post: Post; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${light ? 'bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md' : 'bg-[#E8F3FF] text-[#1C74EC]'}`}>
      <post.icon className="size-3.5" strokeWidth={2} />{post.tag}
    </span>
  )
}

/** Card used on the listing, the home page and under each article. */
export function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <a href={postHref(post)} className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-black/[0.05] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(11,18,56,0.35)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={post.img} alt={post.alt} className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" />
        <span className="absolute left-4 top-4"><TagChip post={post} light /></span>
        <span className="absolute bottom-4 right-4 text-[12px] font-semibold text-white/85">Guide {String(index + 1).padStart(2, '0')}</span>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1238]/55 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-[#1C74EC]">{post.title}</h3>
        <p className="mt-2 text-[15px] font-medium leading-relaxed text-body">{post.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 [margin-top:max(1.5rem,auto)]">
          <Byline post={post} />
          <span aria-hidden className="flex size-10 items-center justify-center rounded-full ring-1 ring-line transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#1C74EC] group-hover:text-white group-hover:ring-[#1C74EC]">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </a>
  )
}

function Featured({ post }: { post: Post }) {
  return (
    <a href={postHref(post)} className="group grid overflow-hidden rounded-[28px] bg-[#0B1238] text-white lg:grid-cols-[1.25fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
        <Photo src={post.img} alt={post.alt} className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1238]/40" />
      </div>
      <div className="relative flex flex-col p-7 sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#1C74EC]/35 blur-[90px]" />
        <div className="relative flex items-center gap-2">
          <TagChip post={post} light />
          <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8FD3FF]">Featured guide</span>
        </div>
        <h2 className="relative mt-6 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">{post.title}</h2>
        <p className="relative mt-4 max-w-[440px] text-[16px] font-medium leading-relaxed text-white/75">{post.summary}</p>
        <div className="relative mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-6 [margin-top:max(2rem,auto)]">
          <Byline post={post} light />
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-ink transition-colors group-hover:bg-[#8FD3FF]">
            Read the guide <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </a>
  )
}

export default function BlogApp() {
  const [tag, setTag] = useState('All')
  const reduce = !!useReducedMotion()
  const list = tag === 'All' ? POSTS : POSTS.filter((p) => p.tag === tag)
  const [lead, ...rest] = list

  return (
    <InnerPage route="blog">
      <PageHero
        crumb="Blog"
        image={IMG.campus(15)}
        tall={false}
        line1="Guides for"
        line2={<em className={GRAD_LIGHT}>MBBS aspirants.</em>}
        facts={[
          ['Written by', 'Anna Medical College'],
          ['For', 'Parents and students'],
          ['Topics', TAGS.slice(1).join(' · ')],
        ]}
      />

      <section aria-labelledby="guides-title" className="py-14 lg:py-20">
        <Container>
          <SplitHead label="All guides" id="guides-title">
            Clear answers, <span className={GRAD}>before you decide.</span>
          </SplitHead>

          {/* Topic filter */}
          <Rise className="mt-10 flex flex-wrap items-center justify-between gap-4 lg:mt-12">
            <div role="tablist" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
              {TAGS.map((t) => {
                const n = t === 'All' ? POSTS.length : POSTS.filter((p) => p.tag === t).length
                const on = t === tag
                return (
                  <button
                    key={t} role="tab" aria-selected={on} onClick={() => setTag(t)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors ${on ? 'bg-[#0B1238] text-white' : 'bg-white text-ink ring-1 ring-line hover:ring-ink/30'}`}
                  >
                    {t}<span className={on ? 'text-[#8FD3FF]' : 'text-body'}>{n}</span>
                  </button>
                )
              })}
            </div>
            <p className="text-[14px] font-medium text-body">{list.length} {list.length === 1 ? 'guide' : 'guides'}</p>
          </Rise>

          <AnimatePresence mode="wait">
            <motion.div
              key={tag}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-6"
            >
              {lead && <Featured post={lead} />}
              {rest.length > 0 && (
                <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p) => (
                    <li key={p.slug}><PostCard post={p} index={POSTS.indexOf(p)} /></li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Ask a question */}
          <Rise className="mt-14 lg:mt-16">
            <div className="flex flex-col gap-6 rounded-[28px] bg-white p-7 ring-1 ring-black/[0.05] sm:p-9 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-body">Not covered here?</p>
                <p className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">Ask the admissions team directly.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={tel(CONTACT.phones[0])} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0B1238] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1C74EC]">
                  <Phone className="size-4" /> {CONTACT.phones[0]}
                </a>
                <a href={`mailto:${CONTACT.international}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink/30">
                  <Mail className="size-4" /> Email admissions
                </a>
              </div>
            </div>
          </Rise>
        </Container>
      </section>
    </InnerPage>
  )
}
