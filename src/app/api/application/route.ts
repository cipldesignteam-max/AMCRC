/**
 * Eligibility applications from /eligibility (multipart: an `application` JSON field plus one
 * file per document).
 *
 * Everything is checked again here, then forwarded to the admin team's endpoint in
 * APPLICATION_WEBHOOK_URL as multipart form data. Nothing is stored or logged: these are
 * identity documents. Without a destination the live site refuses the application, so nobody
 * is told it was sent when it was not.
 */
import { randomBytes } from 'node:crypto'
import { BLANK, docsFor, MAX_TOTAL, validateStep, type Values } from '../../../shared/amc/application'

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status })

/** Trust the file's first bytes, not its name or declared type. */
function kind(b: Uint8Array): { ext: string; type: string } | null {
  const starts = (...sig: number[]) => sig.every((x, i) => b[i] === x)
  if (starts(0x25, 0x50, 0x44, 0x46)) return { ext: 'pdf', type: 'application/pdf' }
  if (starts(0xff, 0xd8, 0xff)) return { ext: 'jpg', type: 'image/jpeg' }
  if (starts(0x89, 0x50, 0x4e, 0x47)) return { ext: 'png', type: 'image/png' }
  return null
}

function readValues(raw: unknown): Values {
  const src = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const out: Record<string, string | boolean> = {}
  for (const [k, d] of Object.entries(BLANK)) {
    out[k] = typeof d === 'boolean' ? src[k] === true : typeof src[k] === 'string' ? (src[k] as string).trim().slice(0, 160) : ''
  }
  return out as unknown as Values
}

export async function POST(request: Request) {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_TOTAL + 200_000) return fail(413, 'too-large')

  let form: FormData
  let v: Values
  try {
    form = await request.formData()
    v = readValues(JSON.parse(String(form.get('application'))))
  } catch {
    return fail(400, 'invalid')
  }

  const errors = { ...validateStep('details', v), ...validateStep('neet', v), ...validateStep('review', v) }
  if (Object.keys(errors).length) return fail(422, 'fields')

  const ref = `AMC-${randomBytes(4).toString('hex').toUpperCase()}`
  const files: { id: string; file: File }[] = []
  let total = 0
  for (const doc of docsFor(v)) {
    const f = form.get(doc.id)
    if (!(f instanceof File) || !f.size) {
      if (doc.required) return fail(422, 'documents')
      continue
    }
    total += f.size
    if (total > MAX_TOTAL) return fail(413, 'too-large')
    const bytes = new Uint8Array(await f.arrayBuffer())
    const k = kind(bytes)
    if (!k) return fail(422, 'file-type')
    files.push({ id: doc.id, file: new File([bytes], `${ref}-${doc.id}.${k.ext}`, { type: k.type }) })
  }

  const hook = process.env.APPLICATION_WEBHOOK_URL
  if (!hook) {
    if (process.env.NODE_ENV !== 'production') return Response.json({ ok: true, ref, delivered: false })
    console.error('[application] APPLICATION_WEBHOOK_URL is not set; application refused')
    return fail(503, 'not-configured')
  }

  const out = new FormData()
  out.set('application', JSON.stringify({ ref, ...v, applicationFee: 0, receivedAt: new Date().toISOString(), documents: files.map((x) => x.file.name) }))
  for (const { id, file } of files) out.set(id, file)
  try {
    const res = await fetch(hook, { method: 'POST', body: out, signal: AbortSignal.timeout(25_000) })
    if (!res.ok) throw new Error(`endpoint responded ${res.status}`)
  } catch (err) {
    console.error('[application] forwarding failed', ref, err instanceof Error ? err.message : 'unknown error')
    return fail(502, 'delivery')
  }
  return Response.json({ ok: true, ref, delivered: true })
}
