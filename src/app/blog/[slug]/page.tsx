import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { POSTS, getPost } from '../../../shared/amc/blog'
import App from './PostApp'

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getPost(slug)
  if (!p) return {}
  return {
    title: `${p.title} | Anna Medical College blog`,
    description: p.summary,
    alternates: { canonical: `https://amcrc.org/blog/${p.slug}` },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getPost(slug)) notFound()
  return <App slug={slug} />
}
