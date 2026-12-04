// Emails every form submission to the team inbox through Brevo's transactional API.
// Server-side only. Needs BREVO_API_KEY in the environment. This replaces the browser
// call to FormSubmit, which could stall the form and silently drop the email.
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email'
const DEFAULT_TO = 'orbitboyzz@gmail.com'
const DEFAULT_FROM = 'alex@orbitboyzz.me' // the sender verified in Brevo

const SOURCE_LABELS: Record<string, string> = {
  book: 'Marketing call form (/book)',
  'book-website': 'Website call form (/book-website)',
  start: 'Lead form, no call booked (/start)',
  intake: 'Intake form',
  discovery: 'Discovery form',
  qualify: 'Qualify form',
}

// Shown first and in this order; every other field follows alphabetically.
const FIRST = ['business', 'contact_name', 'name', 'phone', 'email', 'category', 'decision_maker']
// Already folded into the other rows, or internal.
const HIDDEN = new Set(['segment', 'status', 'source'])

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const label = (key: string) => {
  const text = key.replace(/_/g, ' ').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function orderedRows(fields: Record<string, string>): [string, string][] {
  const keys = Object.keys(fields).filter((key) => !HIDDEN.has(key))
  const first = FIRST.filter((key) => keys.includes(key))
  const rest = keys.filter((key) => !FIRST.includes(key) && key !== 'details').sort()
  const last = keys.includes('details') ? ['details'] : []
  return [...first, ...rest, ...last].map((key) => [label(key), fields[key] || '(left blank)'])
}

export async function sendLeadEmail(source: string, email: string, fields: Record<string, string>) {
  const key = process.env.BREVO_API_KEY
  if (!key) throw new Error('BREVO_API_KEY is not set')

  const who = fields.business || fields.contact_name || fields.name || email
  const rows = orderedRows({ ...fields, email })
  const from = SOURCE_LABELS[source] || `Form: ${source}`
  const html =
    `<p style="font:15px/1.5 Arial,sans-serif;margin:0 0 12px">New submission from <strong>${esc(from)}</strong>.</p>` +
    '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;font:14px/1.45 Arial,sans-serif">' +
    rows
      .map(
        ([name, value]) =>
          `<tr><td style="border:1px solid #ddd;background:#f6f6f4;vertical-align:top;white-space:nowrap"><strong>${esc(name)}</strong></td>` +
          `<td style="border:1px solid #ddd;vertical-align:top">${esc(value).replace(/\n/g, '<br>')}</td></tr>`,
      )
      .join('') +
    '</table>'
  const text = [`New submission from ${from}.`, '', ...rows.map(([name, value]) => `${name}: ${value}`)].join('\n')

  const res = await fetch(BREVO_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json', 'api-key': key },
    body: JSON.stringify({
      sender: { name: 'OrbitBoyzz site', email: process.env.LEAD_NOTIFY_FROM || DEFAULT_FROM },
      to: (process.env.LEAD_NOTIFY_TO || DEFAULT_TO).split(',').map((address) => ({ email: address.trim() })),
      replyTo: { email },
      subject: `New lead: ${who} (${source})`,
      htmlContent: html,
      textContent: text,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Brevo responded ${res.status}: ${(await res.text()).slice(0, 200)}`)
}
