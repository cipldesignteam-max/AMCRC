import type { MetadataRoute } from 'next'
import { POSTS } from '../shared/amc/blog'

const PAGES = ['', 'about', 'academics', 'admissions', 'eligibility', 'students', 'faq', 'blog', 'contact', ...POSTS.map((p) => `blog/${p.slug}`)]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `https://amcrc.org/${p}` }))
}
