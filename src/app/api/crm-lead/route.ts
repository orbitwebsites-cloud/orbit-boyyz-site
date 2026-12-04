// Receives form submissions from the site, saves them to the Orbit CRM (lead_form segment)
// and emails every answer to the team inbox.
import { syncFormToCrm } from '@/lib/crmSync'
import { sendLeadEmail } from '@/lib/leadEmail'

const SOURCES = /^[a-z0-9_-]{1,40}$/
const MAX_FIELD = 2000

export async function POST(request: Request) {
  let body: { source?: unknown; fields?: unknown }
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }
  const source = typeof body.source === 'string' && SOURCES.test(body.source) ? body.source : null
  if (!source || !body.fields || typeof body.fields !== 'object') {
    return Response.json({ ok: false, error: 'invalid_request' }, { status: 400 })
  }
  const fields: Record<string, string> = {}
  for (const [key, value] of Object.entries(body.fields as Record<string, unknown>)) {
    if (typeof value === 'string' && key.length < 80) fields[key] = value.trim().slice(0, MAX_FIELD)
  }
  const email = fields.email || ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: 'invalid_email' }, { status: 400 })
  }
  // Save to the CRM and email the team at the same time. One failing never blocks the other,
  // and the lead only sees an error when both fail.
  const [crm, mail] = await Promise.allSettled([syncFormToCrm(source, email, fields), sendLeadEmail(source, email, fields)])
  if (crm.status === 'rejected') console.error('crm-lead sync failed', crm.reason)
  if (mail.status === 'rejected') console.error('crm-lead email failed', mail.reason)
  const saved = crm.status === 'fulfilled'
  const emailed = mail.status === 'fulfilled'
  if (!saved && !emailed) return Response.json({ ok: false, error: 'crm_unavailable' }, { status: 502 })
  return Response.json({ ok: true, id: saved ? crm.value : null, saved, emailed })
}
