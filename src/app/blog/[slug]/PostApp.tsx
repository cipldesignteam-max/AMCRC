'use client'
/**
 * One guide. The article text is not written yet, so the body shows a clearly
 * marked placeholder until AMC supplies it (Post.body).
 */
import { openEligibility } from '../../../shared/amc/EligibilityForm'
import React from 'react'
import { ArrowLeft, ArrowRight, Mail, Phone } from 'lucide-react'

import { Container, Photo } from '../../../shared/amc/ui'
import { CONTACT } from '../../../shared/amc/site'
import { POSTS, getPost } from '../../../shared/amc/blog'
import { InnerPage, Rise } from '../../_ui/editorial'
import { Byline, PostCard, TagChip } from '../BlogApp'

const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`

/** Body lines: "## " starts a section heading, "- " a list item, anything else a paragraph. */
function ArticleBody({ lines }: { lines: string[] }) {
  const blocks: React.ReactNode[] = []
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (l.startsWith('## ')) {
      blocks.push(<h2 key={i} className="pt-6 text-[26px] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[30px]">{l.slice(3)}</h2>)
    } else if (l.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2))
      i--
      blocks.push(
        <ul key={i} className="divide-y divide-line overflow-hidden rounded-[20px] bg-white ring-1 ring-black/[0.05]">
          {items.map((t) => (
            <li key={t} className="flex gap-3.5 px-5 py-3.5 text-[17px] leading-relaxed text-ink">
              <span aria-hidden className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#1C74EC]" />{t}
            </li>
          ))}
        </ul>,
      )
    } else {
      blocks.push(<p key={i} className={blocks.length === 0 ? 'text-[20px] font-medium leading-[1.65] text-ink' : ''}>{l}</p>)
    }
  }
  return <div className="space-y-5 text-[18px] leading-[1.75] text-ink/85">{blocks}</div>
}

export default function PostApp({ slug }: { slug: string }) {
  const post = getPost(slug)!
  const others = POSTS.filter((p) => p.slug !== slug)

  return (
    <InnerPage route="blog">
      <article>
        {/* Header */}
        <header className="pb-10 pt-32 sm:pt-36 lg:pb-12">
          <Container>
            <Rise className="mx-auto max-w-[860px]">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-body">
                <a href="/" className="hover:text-ink">Home</a><span aria-hidden className="text-ink/25">/</span>
                <a href="/blog" className="hover:text-ink">Blog</a><span aria-hidden className="text-ink/25">/</span>
                <span className="text-ink">{post.tag}</span>
              </nav>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <TagChip post={post} />
                <span className="text-[13px] font-medium text-body">Guide {String(POSTS.indexOf(post) + 1).padStart(2, '0')} of {POSTS.length}</span>
              </div>
              <h1 className="mt-5 text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink text-balance sm:text-[56px] lg:text-[64px]">{post.title}</h1>
              <p className="mt-5 max-w-[680px] text-[19px] font-medium leading-relaxed text-body sm:text-[21px]">{post.summary}</p>
              <div className="mt-8 border-t border-line pt-5"><Byline post={post} /></div>
            </Rise>
          </Container>
        </header>

        {/* Cover */}
        <Container>
          <Rise className="overflow-hidden rounded-[28px] sm:rounded-[36px]">
            <Photo src={post.img} alt={post.alt} className="aspect-[16/9] w-full sm:aspect-[21/9]" />
          </Rise>
        </Container>

        {/* Body + side rail */}
        <Container className="py-12 lg:py-16">
          <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div className="max-w-[680px]">
              {post.body?.length ? (
                <ArticleBody lines={post.body} />
              ) : (
                <div className="rounded-[24px] border-2 border-dashed border-ink/15 p-7 sm:p-9">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-body">Article in preparation</p>
                  <p className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-ink">[Article text to be supplied by AMC]</p>
                  <p className="mt-3 text-[16px] font-medium leading-relaxed text-body">This guide will cover: {post.summary.charAt(0).toLowerCase() + post.summary.slice(1)}</p>
                  <p className="mt-5 text-[15px] font-medium text-body">Until it is published, the admissions team can answer these questions directly.</p>
                </div>
              )}

              <a href="/blog" className="mt-10 inline-flex items-center gap-2 text-[15px] font-semibold text-[#1C74EC] hover:underline">
                <ArrowLeft className="size-4" /> All guides
              </a>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
              <div className="relative overflow-hidden rounded-[24px] bg-[#0B1238] p-6 text-white">
                <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[#1C74EC]/40 blur-[70px]" />
                <p className="relative text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8FD3FF]">For parents</p>
                <p className="relative mt-3 text-[22px] font-semibold leading-snug tracking-[-0.02em]">Is your child eligible for the MBBS?</p>
                <p className="relative mt-2 text-[14px] font-medium text-white/70">Age, grades and English, checked in a minute.</p>
                <button type="button" onClick={openEligibility} className="relative mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-ink transition-colors hover:bg-[#8FD3FF]">
                  Check eligibility <ArrowRight className="size-4" />
                </button>
              </div>
              <div className="rounded-[24px] bg-white p-6 ring-1 ring-black/[0.05]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-body">Talk to admissions</p>
                <a href={tel(CONTACT.phones[0])} className="mt-4 flex items-center gap-3 text-[17px] font-semibold text-ink hover:text-[#1C74EC]"><Phone className="size-4 text-[#1C74EC]" />{CONTACT.phones[0]}</a>
                <a href={`mailto:${CONTACT.international}`} className="mt-3 flex items-center gap-3 text-[15px] font-semibold text-ink hover:text-[#1C74EC]"><Mail className="size-4 shrink-0 text-[#1C74EC]" />Email admissions</a>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {/* More guides */}
      {others.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-line pb-16 pt-12 lg:pb-20">
          <Container>
            <div className="flex items-end justify-between gap-4">
              <h2 id="more-title" className="text-[28px] font-semibold tracking-[-0.03em] text-ink sm:text-[36px]">More guides</h2>
              <a href="/blog" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1C74EC] hover:underline">See all <ArrowRight className="size-4" /></a>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => <li key={p.slug}><PostCard post={p} index={POSTS.indexOf(p)} /></li>)}
            </ul>
          </Container>
        </section>
      )}
    </InnerPage>
  )
}
