'use client'
/** Form controls shared by the site's forms. */
import React, { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { EASE } from './ui'

export const inputCls = (bad: boolean) =>
  `h-12 w-full rounded-2xl bg-[#F6F8FC] px-4 text-[15px] font-medium text-ink outline-none ring-1 transition-shadow placeholder:text-body/60 focus:ring-2 focus:ring-[#1C74EC] ${bad ? 'ring-red-400' : 'ring-black/[0.06]'}`

export function Field({
  label, required, error, hint, className = '', children,
}: {
  label: string; required?: boolean; error?: string; hint?: string; className?: string
  children: (p: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; 'aria-required'?: boolean }) => React.ReactNode
}) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between text-[13px] font-semibold text-ink">
        <span>{label} {required && <span className="text-[#1C74EC]">*</span>}</span>
        {hint && <span className="font-medium text-body">{hint}</span>}
      </label>
      <div className="mt-2">
        {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-err` : undefined, 'aria-required': required || undefined })}
      </div>
      {error && <p id={`${id}-err`} className="mt-1.5 text-[13px] font-medium text-red-600">{error}</p>}
    </div>
  )
}

export function Tick({ name, checked, onChange, error, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" aria-invalid={error ? true : undefined} />
        <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md ring-1 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#1C74EC] ${checked ? 'bg-[#1C74EC] text-white ring-[#1C74EC]' : error ? 'bg-white ring-red-400' : 'bg-white ring-black/20'}`}>
          {checked && <Check className="size-3.5" strokeWidth={3} />}
        </span>
        <span className="text-[14px] font-medium leading-relaxed text-ink/80">{children} <span className="text-[#1C74EC]">*</span></span>
      </label>
      {error && <p className="ml-8 mt-1 text-[13px] font-medium text-red-600">{error}</p>}
    </div>
  )
}

type Option = { value: string; label: string; hint?: string }

/** Custom single-select: a button plus a listbox, styled like the form fields. */
export function Dropdown({
  name, value, options, onChange, placeholder, invalid, inline = false, menuClass = '', label, fieldProps,
}: {
  name: string; value: string; options: Option[]; onChange: (v: string) => void
  placeholder?: string; invalid?: boolean; inline?: boolean; menuClass?: string; label?: string
  fieldProps?: Record<string, unknown>
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const listId = useId()
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => { setActive(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(true) }
  const pick = (i: number) => { onChange(options[i].value); setOpen(false); btn.current?.focus() }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); return }
    if (e.key === 'Tab') { setOpen(false); return }
    if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(e.key)) e.preventDefault()
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) show(); return }
    if (e.key === 'ArrowDown') setActive((a) => Math.min(options.length - 1, a + 1))
    if (e.key === 'ArrowUp') setActive((a) => Math.max(0, a - 1))
    if (e.key === 'Home') setActive(0)
    if (e.key === 'End') setActive(options.length - 1)
    if (e.key === 'Enter' || e.key === ' ') pick(active)
  }

  return (
    <div ref={root} className={`relative ${inline ? 'flex shrink-0' : ''}`}>
      <button
        ref={btn} type="button" name={name} {...fieldProps}
        aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}
        className={inline
          ? 'flex h-12 items-center gap-1 rounded-l-2xl border-r border-black/[0.07] pl-4 pr-2.5 text-[15px] font-semibold text-ink outline-none focus-visible:bg-[#EAF3FF]'
          : `${inputCls(!!invalid)} flex items-center justify-between gap-3 text-left ${open ? 'ring-2 ring-[#1C74EC]' : ''}`}
      >
        <span className={`truncate ${current ? 'text-ink' : 'text-body/60'}`}>{inline ? value : current?.label ?? placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-body transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list} id={listId} role="listbox" aria-label={label}
            aria-activedescendant={`${listId}-${active}`}
            initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className={`absolute left-0 top-[calc(100%+8px)] z-30 max-h-64 origin-top overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-[0_24px_60px_-18px_rgba(11,18,56,0.35)] ring-1 ring-black/[0.06] ${inline ? 'w-60' : 'w-full'} ${menuClass}`}
          >
            {options.map((o, i) => {
              const selected = o.value === value
              return (
                <li
                  key={o.value} id={`${listId}-${i}`} data-i={i} role="option" aria-selected={selected}
                  onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${i === active ? 'bg-[#F0F5FD]' : ''} ${selected ? 'text-[#1C74EC]' : 'text-ink'}`}
                >
                  <span className="flex items-baseline gap-2.5">
                    {o.hint && <span className="w-11 shrink-0 font-semibold">{o.hint}</span>}
                    <span>{o.label}</span>
                  </span>
                  {selected && <Check className="size-4 shrink-0" strokeWidth={2.6} />}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
