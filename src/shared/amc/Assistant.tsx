import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Sparkles, X } from 'lucide-react'
import { CONTACT, type Navigate } from './site'
import { EASE } from './ui'
import { STARTERS, answer, type Action, type Reply } from './assistantKnowledge'

type Msg = { id: number; from: 'bot' | 'user'; text: string; actions?: Action[]; typing?: boolean }

const CREST = '/brand/amc-emblem.png'
/** WhatsApp chat link. Uses the college mobile number; confirm it is the WhatsApp line. */
const WHATSAPP = `https://wa.me/${CONTACT.phones[1].replace(/\D/g, '')}`
// Optional: point this at a chat endpoint ({ messages } → { reply }) to use a hosted model.
// Without it, answers come from the site's own published content.
const REMOTE = process.env.NEXT_PUBLIC_ASSISTANT_URL

async function ask(history: Msg[], question: string): Promise<Reply> {
  if (REMOTE) {
    try {
      const res = await fetch(REMOTE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...history, { from: 'user', text: question }].map((m) => ({ role: m.from === 'user' ? 'user' : 'assistant', content: m.text })) }),
      })
      if (res.ok) {
        const data = (await res.json()) as { reply?: string }
        if (data.reply) return { text: data.reply }
      }
    } catch { /* fall back to the local answers */ }
  }
  return answer(question)
}

let nextId = 1

/** Floating AI assistant: a launcher in the corner that opens a chat panel. */
export function Assistant({ go }: { go: Navigate }) {
  const reduce = !!useReducedMotion()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, from: 'bot', text: 'Hi, I’m the AMC assistant. Ask me anything about studying MBBS at Anna Medical College: fees, eligibility, intakes, hostels or clinical training.' },
  ])
  const list = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: reduce ? 'auto' : 'smooth' }) }, [msgs, reduce])
  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => field.current?.focus(), 200)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); launcher.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(t); window.removeEventListener('keydown', onKey) }
  }, [open])

  const send = async (raw: string) => {
    const q = raw.trim()
    if (!q || busy) return
    setInput('')
    setBusy(true)
    const user: Msg = { id: nextId++, from: 'user', text: q }
    const typingId = nextId++
    setMsgs((m) => [...m, user, { id: typingId, from: 'bot', text: '', typing: true }])
    const [reply] = await Promise.all([ask(msgs, q), new Promise((r) => setTimeout(r, reduce ? 0 : 650))])

    // Reveal the reply progressively, as a model would stream it
    const words = reply.text.split(/(\s+)/)
    if (reduce) {
      setMsgs((m) => m.map((x) => (x.id === typingId ? { ...x, text: reply.text, actions: reply.actions, typing: false } : x)))
    } else {
      for (let i = 1; i <= words.length; i += 3) {
        const text = words.slice(0, i).join('')
        setMsgs((m) => m.map((x) => (x.id === typingId ? { ...x, text, typing: false } : x)))
        await new Promise((r) => setTimeout(r, 22))
      }
      setMsgs((m) => m.map((x) => (x.id === typingId ? { ...x, text: reply.text, actions: reply.actions } : x)))
    }
    setBusy(false)
  }

  const act = (a: Action) => {
    if (a.href) window.open(a.href, '_blank', 'noopener')
    else if (a.route) { setOpen(false); go(a.route) }
  }

  const fresh = msgs.length === 1

  return (
    <>
      {/* Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.a
            key="whatsapp"
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with us on WhatsApp"
            initial={reduce ? false : { opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: EASE, delay: 0.05 }}
            className="group fixed bottom-[88px] right-5 z-[60] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.7)] ring-4 ring-white/70 transition-[bottom,transform] duration-300 hover:scale-105 [.has-mobile-bar_&]:bottom-[152px] md:[.has-mobile-bar_&]:bottom-[88px] [.has-menu-open_&]:hidden"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-7 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 sm:block">Chat on WhatsApp</span>
          </motion.a>
        )}
        {!open && (
          <motion.button
            ref={launcher}
            key="launcher"
            initial={reduce ? false : { opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-label="Open the AMC AI assistant"
            className="btn-glass fixed bottom-5 right-5 z-[60] transition-[bottom] duration-300 [.has-mobile-bar_&]:bottom-[84px] md:[.has-mobile-bar_&]:bottom-5 [.has-menu-open_&]:hidden flex min-h-14 items-center gap-2.5 rounded-full pl-2 pr-5 text-[15px] font-semibold"
          >
            <span className="relative flex size-10 items-center justify-center rounded-full bg-white/20">
              {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />}
              <Sparkles className="relative size-5" />
            </span>
            <span className="hidden sm:inline">Ask AMC Assistant</span>
            <span className="sm:hidden">Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="false"
            aria-label="AMC AI assistant"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-2 bottom-2 top-16 z-[60] flex flex-col overflow-hidden rounded-[24px] border border-white/70 bg-white/85 shadow-[0_30px_80px_-20px_rgba(14,20,70,0.45)] backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:top-auto sm:h-[min(640px,calc(100svh-120px))] sm:w-[400px]"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1C74EC] via-[#2399F2] to-[#27B6F7] px-5 pb-5 pt-4 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-2xl" aria-hidden />
              <div className="relative flex items-center gap-3">
                <span className="flex size-11 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-soft">
                  <img src={CREST} alt="" className="size-full object-contain" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-base font-bold">AMC Assistant <Sparkles className="size-4" /></p>
                  <p className="flex items-center gap-1.5 text-sm text-white/85">
                    <span className="size-2 rounded-full bg-[#7CF3A0] shadow-[0_0_8px_#7CF3A0]" /> Online · answers in seconds
                  </p>
                </div>
                <button onClick={() => { setOpen(false); launcher.current?.focus() }} aria-label="Close assistant" className="flex size-10 items-center justify-center rounded-full bg-white/15 transition-colors duration-150 hover:bg-white/25">
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`flex ${m.from === 'user' ? 'justify-end' : 'items-end gap-2'}`}
                >
                  {m.from === 'bot' && (
                    <span className="mb-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1C74EC] to-[#27B6F7] text-white">
                      <Sparkles className="size-3.5" />
                    </span>
                  )}
                  <div className={`max-w-[82%] ${m.from === 'user' ? '' : ''}`}>
                    <div
                      className={`whitespace-pre-line rounded-[18px] px-4 py-3 text-[15px] leading-relaxed ${
                        m.from === 'user'
                          ? 'btn-glass rounded-br-[6px] !shadow-none'
                          : 'rounded-bl-[6px] bg-white text-ink shadow-soft ring-1 ring-line'
                      }`}
                    >
                      {m.typing ? (
                        <span className="flex items-center gap-1 py-1" aria-label="Assistant is typing">
                          {[0, 1, 2].map((d) => (
                            <motion.span
                              key={d}
                              className="size-2 rounded-full bg-[#2399F2]"
                              animate={reduce ? undefined : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                              transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                            />
                          ))}
                        </span>
                      ) : m.text}
                    </div>
                    {m.actions && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.actions.map((a) => (
                          <button
                            key={a.label}
                            onClick={() => act(a)}
                            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#9CCBF7] bg-white px-3 text-sm font-semibold text-[#1C74EC] transition-colors duration-150 hover:bg-[#EAF4FE]"
                          >
                            {a.label} <ArrowUpRight className="size-3.5" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {fresh && (
                <div className="pt-2">
                  <p className="px-1 text-sm font-semibold text-body">Try asking</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {STARTERS.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={reduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: EASE, delay: 0.1 + i * 0.04 }}
                        onClick={() => send(s)}
                        className="min-h-10 rounded-full bg-white px-3.5 text-left text-sm font-medium text-ink shadow-soft ring-1 ring-line transition-colors duration-150 hover:ring-[#9CCBF7]"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => { e.preventDefault(); void send(input) }}
              className="border-t border-line bg-white/90 p-3"
            >
              <div className="flex items-end gap-2 rounded-[18px] bg-surface p-1.5 pl-4 ring-1 ring-transparent transition-shadow focus-within:ring-[#9CCBF7]">
                <label htmlFor="amc-assistant-input" className="sr-only">Ask a question</label>
                <textarea
                  id="amc-assistant-input"
                  ref={field}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(input) } }}
                  placeholder="Ask about fees, eligibility, hostels…"
                  className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  aria-label="Send"
                  className="btn-glass flex size-10 shrink-0 items-center justify-center rounded-full disabled:opacity-40 disabled:!shadow-none"
                >
                  <ArrowUp className="size-5" />
                </button>
              </div>
              <p className="mt-2 px-1 text-center text-[13px] text-muted">Answers come from AMC’s published information.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
