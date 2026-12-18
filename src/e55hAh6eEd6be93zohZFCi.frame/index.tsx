import React from 'react'
import { Stethoscope } from 'lucide-react'

import { PageHero, SitePage } from '../shared/amc/SiteShell'
import { FAQAccordion, Field, inputCls } from '../shared/amc/blocks'
import { Button, CountUp, Float, FramedVisual, GlassCard, IconTile, MixedHeading, Placeholder, Section, SectionLabel } from '../shared/amc/ui'
import { IMG, type Navigate } from '../shared/amc/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const COLORS = [
  { name: 'Ink', hex: '#0E1446', use: 'Headings, dark buttons' },
  { name: 'Body', hex: '#4B5563', use: 'Paragraphs' },
  { name: 'Muted', hex: '#9CA3AF', use: 'Statement tails, captions' },
  { name: 'Alt background', hex: '#F6F7F9', use: 'Alternate sections' },
  { name: 'Surface', hex: '#F3F4F6', use: 'Bento & feature cards' },
  { name: 'Sky', hex: '#0F8A9C', use: 'Frames, charts' },
  { name: 'Sky soft', hex: '#CFEFF1', use: 'Gradients, focus' },
  { name: 'Brand blue', hex: '#23338A', use: 'Links, active nav' },
  { name: 'Lime', hex: '#E9B949', use: 'Primary CTA, accents' },
  { name: 'Border', hex: '#E5E7EB', use: 'Dividers' },
]

export default function StyleGuide(props: Props) {
  const { onNavigate } = { ...args, ...props }
  return (
    <SitePage route="styleguide" onNavigate={onNavigate}>
      <PageHero label="Design system" title="Style *Guide*" intro="The building blocks of the Anna Medical College website." crumbs={['Style guide']} />

      <Section>
        <Block title="Colours">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => (
              <div key={c.hex} className="overflow-hidden rounded-[18px] border border-line">
                <div className="h-20" style={{ background: c.hex }} />
                <div className="p-3">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="font-mono text-xs text-body">{c.hex}</p>
                  <p className="mt-1 text-xs text-body">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Typography">
          <div className="space-y-6">
            <p className="text-sm text-body">Sans: <span className="font-semibold text-ink">Urbanist</span> (300–900). Italic: <em className="font-serif font-medium text-base text-ink">Urbanist Italic</em>, for emphasis words and bracket labels only. No serif.</p>
            <MixedHeading as="h1" text="H1 · We are *Anna Medical College*" />
            <MixedHeading text="H2 · Built for *Future Doctors*" />
            <MixedHeading as="h3" text="H3 · Twenty pixels, *semibold*" />
            <p className="max-w-2xl text-base text-body">Body · 16px. A 5-year MBBS programme in Mauritius, with small-group learning, dedicated faculty support and clinical training in government hospitals.</p>
            <p className="max-w-4xl text-[28px] font-medium leading-[1.25]">Big statement paragraph. <span className="text-muted">The rest of it is muted grey.</span></p>
            <div className="flex flex-wrap gap-6"><SectionLabel>About AMC</SectionLabel><SectionLabel>Why AMC</SectionLabel><SectionLabel>Admissions</SectionLabel></div>
          </div>
        </Block>

        <Block title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button>Apply Now</Button>
            <Button variant="white">Explore MBBS</Button>
            <Button variant="dark">Explore More</Button>
            <Button variant="outline" arrow={false}>Outline</Button>
          </div>
        </Block>
      </Section>

      <Section alt>
        <Block title="Glass cards & framed visuals">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[24px] p-8">
              <img src={IMG.heroSky} alt="" className="absolute inset-0 size-full object-cover" />
              <Float className="relative">
                <GlassCard className="w-fit p-4">
                  <p className="text-[14px] text-body">MBBS Programme</p>
                  <p className="text-sm font-medium">5 years · 10 semesters</p>
                </GlassCard>
              </Float>
            </div>
            <div className="relative pb-6">
              <FramedVisual inner="p-6"><p className="font-medium">Framed visual</p><p className="mt-1 text-sm text-body">Sky gradient frame around white content.</p></FramedVisual>
              <div className="absolute -bottom-1 left-6 rounded-[14px] border-2 border-lime bg-white px-4 py-3 shadow-float"><p className="text-sm font-medium">Lime-outlined floating card</p></div>
            </div>
          </div>
        </Block>

        <Block title="Bento & stat cards">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] bg-surface p-6"><IconTile className="bg-white"><Stethoscope className="size-[18px]" /></IconTile><p className="mt-8 font-medium">Feature card</p></div>
            <div className="rounded-[24px] bg-white p-6 shadow-soft"><p className="text-4xl font-medium tracking-tight"><CountUp to={7500} suffix="+" /></p><p className="mt-2 text-sm text-body">Stat card with count-up</p></div>
            <div className="rounded-[24px] bg-ink p-6 text-white"><p className="text-sm text-white/70">Dark card</p><p className="mt-8 text-xl font-medium">Since 2012</p></div>
          </div>
        </Block>

        <Block title="Form elements & accordion">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <Field label="Text input"><input className={inputCls} placeholder="Placeholder" /></Field>
              <Field label="With error" error="This field is required."><input className={`${inputCls} !border-red-700`} /></Field>
              <Field label="Select"><select className={inputCls}><option>July intake</option><option>September intake</option></select></Field>
            </div>
            <FAQAccordion items={[{ q: 'Accordion question', a: 'The answer appears here.' }, { q: 'Another question', a: 'Only one stays open at a time.' }]} />
          </div>
        </Block>

        <Block title="Placeholder">
          <Placeholder label="Photo: Library" className="h-32 max-w-sm" />
        </Block>
      </Section>
    </SitePage>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-12 first:pt-0 last:border-0 last:pb-0">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-body">{title}</h2>
      {children}
    </div>
  )
}

export const args = {}
export const argTypes = {}
