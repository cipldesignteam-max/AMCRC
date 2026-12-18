/**
 * Eligibility enquiries from the site's pop-up form.
 *
 * Validates the fields again on the server. If ENQUIRY_WEBHOOK_URL is set (a CRM, Zapier,
 * Google Apps Script or similar endpoint), the enquiry is forwarded there as JSON.
 * Until it is set, enquiries are only written to the server log.
 */

const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }

  const enquiry = {
    name: str(body.name, 120),
    mobile: `${str(body.code, 6)} ${str(body.mobile, 20)}`.trim(),
    email: str(body.email, 160),
    city: str(body.city, 80),
    region: str(body.region, 40),
    centre: str(body.centre, 60),
    neet: str(body.neet, 3) || null,
    message: str(body.message, 2000),
    awareAbroad: body.abroad === true,
    consent: body.consent === true,
    page: str(body.page, 200),
    receivedAt: new Date().toISOString(),
  }

  const missing = !enquiry.name || !str(body.mobile) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email) ||
    !enquiry.city || !enquiry.centre || !enquiry.awareAbroad || !enquiry.consent ||
    (enquiry.region === 'India' && !enquiry.neet)
  if (missing) return Response.json({ ok: false, error: 'Missing required fields' }, { status: 422 })

  const hook = process.env.ENQUIRY_WEBHOOK_URL
  if (hook) {
    try {
      const res = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry) })
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
    } catch (err) {
      console.error('[enquiry] forwarding failed', err)
      return Response.json({ ok: false, error: 'Could not deliver enquiry' }, { status: 502 })
    }
  } else {
    console.info('[enquiry] received (ENQUIRY_WEBHOOK_URL not set)', enquiry)
  }

  return Response.json({ ok: true })
}
