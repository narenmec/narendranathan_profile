// Self-contained Vercel Function: intentionally has ZERO imports so Vercel's
// Node.js runtime never has to resolve local modules at runtime (the project
// uses ESM, where extensionless relative imports fail).
//
// Validation rules are mirrored in src/lib/enquiry.ts for the browser form.
// Keep the limits and messages in sync with that file.
//
// Vercel handler shape: `export default { fetch(request) }` is the documented
// Web-standard handler for standalone functions. (A default-exported function
// would instead be called Node-style with IncomingMessage/ServerResponse.)

const MAX_BODY_BYTES = 10_000
const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const DEFAULT_TO_EMAIL = 'sknarengopi@gmail.com'
const DEFAULT_FROM_EMAIL = 'Portfolio Enquiry <onboarding@resend.dev>'
const DEFAULT_RESEND_URL = 'https://api.resend.com/emails'

const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 2,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 5000,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

interface EnquiryValue {
  name: string
  email: string
  subject: string
  message: string
}

type EnquiryErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

type EnquiryValidation =
  | { ok: true; value: EnquiryValue }
  | { ok: false; errors: EnquiryErrors }

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key]
  return typeof value === 'string' ? value.trim() : ''
}

function validateEnquiry(raw: unknown): EnquiryValidation {
  const source =
    raw !== null && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}

  const name = readString(source, 'name')
  const email = readString(source, 'email')
  const subject = readString(source, 'subject')
  const message = readString(source, 'message')

  const errors: EnquiryErrors = {}

  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) {
    errors.name = 'Please enter your name (2-100 characters).'
  }

  if (email.length === 0 || email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (/[\r\n]/.test(subject)) {
    errors.subject = 'Subject must be a single line.'
  } else if (subject.length < LIMITS.subjectMin || subject.length > LIMITS.subjectMax) {
    errors.subject = 'Please enter a subject (2-150 characters).'
  }

  if (message.length < LIMITS.messageMin) {
    errors.message = 'Please enter a message of at least 10 characters.'
  } else if (message.length > LIMITS.messageMax) {
    errors.message = 'Message is too long (maximum 5000 characters).'
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return { ok: true, value: { name, email, subject, message } }
}

const submissions = new Map<string, number[]>()

function jsonResponse(
  body: unknown,
  status: number,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  })
}

function getClientIp(request: Request): string {
  const header = request.headers.get('x-forwarded-for')
  if (!header) return 'unknown'
  const first = header.split(',')[0]?.trim()
  return first || 'unknown'
}

function checkRateLimit(
  ip: string,
  now = Date.now(),
): { limited: boolean; retryAfter: number } {
  const cutoff = now - RATE_LIMIT_WINDOW_MS

  if (submissions.size > 2000) {
    for (const [key, times] of submissions) {
      const latest = times[times.length - 1] ?? 0
      if (latest <= cutoff) submissions.delete(key)
    }
  }

  const recent = (submissions.get(ip) ?? []).filter((time) => time > cutoff)

  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(ip, recent)
    const oldest = recent[0] ?? now
    const retryAfter = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000))
    return { limited: true, retryAfter }
  }

  recent.push(now)
  submissions.set(ip, recent)
  return { limited: false, retryAfter: 0 }
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ] as string,
  )
}

function buildEmail(value: EnquiryValue) {
  const subject = `Website enquiry: ${value.subject}`

  const text = [
    'New enquiry from your portfolio website.',
    '',
    `Name: ${value.name}`,
    `Email: ${value.email}`,
    `Subject: ${value.subject}`,
    '',
    'Message:',
    value.message,
  ].join('\n')

  const htmlMessage = escapeHtml(value.message).replace(/\r?\n/g, '<br>')
  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#1f2937">',
    '<p style="margin:0 0 12px"><strong>New enquiry from your portfolio website.</strong></p>',
    `<p style="margin:0"><strong>Name:</strong> ${escapeHtml(value.name)}</p>`,
    `<p style="margin:0"><strong>Email:</strong> ${escapeHtml(value.email)}</p>`,
    `<p style="margin:0"><strong>Subject:</strong> ${escapeHtml(value.subject)}</p>`,
    '<p style="margin:12px 0 4px"><strong>Message:</strong></p>',
    `<p style="margin:0">${htmlMessage}</p>`,
    '</div>',
  ].join('')

  return { subject, text, html }
}

async function handleEnquiry(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, { Allow: 'POST' })
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0')
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request is too large.' }, 413)
  }

  let rawBody: string
  try {
    rawBody = await request.text()
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request.' }, 400)
  }

  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request is too large.' }, 413)
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request.' }, 400)
  }

  if (parsed === null || typeof parsed !== 'object') {
    return jsonResponse({ ok: false, error: 'Invalid request.' }, 400)
  }

  const record = parsed as Record<string, unknown>

  if (typeof record.botcheck === 'string' && record.botcheck.trim() !== '') {
    return jsonResponse({ ok: true }, 200)
  }

  const rate = checkRateLimit(getClientIp(request))
  if (rate.limited) {
    return jsonResponse(
      { ok: false, error: 'Too many enquiries from this address. Please try again later.' },
      429,
      { 'Retry-After': String(rate.retryAfter) },
    )
  }

  const validation = validateEnquiry(record)
  if (!validation.ok) {
    return jsonResponse({ ok: false, errors: validation.errors }, 400)
  }

  const apiKey = (process.env.RESEND_API_KEY ?? '').trim()
  if (!apiKey) {
    console.error('Enquiry form: RESEND_API_KEY is not configured')
    return jsonResponse(
      { ok: false, error: 'The enquiry form is not configured yet. Please email me directly.' },
      500,
    )
  }

  const to = (process.env.ENQUIRY_TO_EMAIL ?? '').trim() || DEFAULT_TO_EMAIL
  const from = (process.env.ENQUIRY_FROM_EMAIL ?? '').trim() || DEFAULT_FROM_EMAIL
  const endpoint = (process.env.RESEND_API_URL ?? '').trim() || DEFAULT_RESEND_URL
  const email = buildEmail(validation.value)

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: validation.value.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
    })

    if (!upstream.ok) {
      console.error(`Enquiry form: email provider responded with status ${upstream.status}`)
      return jsonResponse(
        { ok: false, error: 'Unable to send your enquiry right now. Please email me directly.' },
        502,
      )
    }
  } catch {
    console.error('Enquiry form: email provider request failed')
    return jsonResponse(
      { ok: false, error: 'Unable to send your enquiry right now. Please email me directly.' },
      502,
    )
  }

  return jsonResponse({ ok: true }, 200)
}

export default {
  fetch(request: Request): Promise<Response> {
    return handleEnquiry(request)
  },
}
