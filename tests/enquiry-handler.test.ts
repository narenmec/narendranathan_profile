import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '../api/enquiry'

const validPayload = {
  name: 'Dr. A. Ravikumar',
  email: 'ravi.kumar@example.edu',
  subject: 'Invitation: Faculty Development Programme',
  message: 'Could you deliver a session on OBE attainment for our faculty?',
}

let fetchMock: ReturnType<typeof vi.fn>

function enquiryRequest(
  payload: unknown,
  options: {
    method?: string
    ip?: string
    rawBody?: string
    headers?: Record<string, string>
  } = {},
) {
  const { method = 'POST', ip = '198.51.100.1', rawBody, headers = {} } = options
  const hasBody = method !== 'GET' && method !== 'HEAD'
  return new Request('http://localhost/api/enquiry', {
    method,
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
      ...headers,
    },
    body: hasBody ? (rawBody ?? JSON.stringify(payload)) : undefined,
  })
}

async function json(response: Response) {
  return (await response.json()) as Record<string, unknown>
}

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 'test_key')
  vi.stubEnv('ENQUIRY_TO_EMAIL', 'sknarengopi@gmail.com')
  vi.stubEnv('ENQUIRY_FROM_EMAIL', 'Portfolio Enquiry <onboarding@resend.dev>')
  vi.stubEnv('RESEND_API_URL', 'https://api.resend.com/emails')
  fetchMock = vi.fn(
    async () =>
      new Response(JSON.stringify({ id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
  )
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('POST /api/enquiry', () => {
  it('exports the Vercel Web-standard fetch handler object', () => {
    // A default-exported function would be invoked Node-style by Vercel with
    // (IncomingMessage, ServerResponse); the object + fetch shape is required.
    expect(typeof handler).toBe('object')
    expect(typeof handler.fetch).toBe('function')
  })

  it('keeps api/enquiry.ts self-contained so Vercel never resolves local ESM imports', () => {
    const source = readFileSync(new URL('../api/enquiry.ts', import.meta.url), 'utf8')
    expect(source).not.toMatch(/^\s*import\s/m)
    expect(source).not.toMatch(/\brequire\s*\(/)
  })

  it('validates exactly like the shared client validator', async () => {
    const { validateEnquiry } = await import('../src/lib/enquiry')
    const cases = [
      {},
      { name: 'A', email: 'bad', subject: 'x', message: 'short' },
      { ...validPayload, email: 'a@b' },
      { ...validPayload, subject: 'line1\nline2' },
      { ...validPayload, message: 'm'.repeat(5001) },
      { ...validPayload, name: '  Valid Name  ' },
    ]

    for (let i = 0; i < cases.length; i += 1) {
      const ip = `198.51.100.${50 + i}`
      const response = await handler.fetch(enquiryRequest(cases[i], { ip }))
      const expected = validateEnquiry(cases[i])

      if (expected.ok) {
        expect(response.status).toBe(200)
      } else {
        expect(response.status).toBe(400)
        const body = await json(response)
        expect(body.errors).toEqual(expected.errors)
      }
    }
  })

  it('sends a valid enquiry through Resend with reply-to and no-store caching', async () => {
    const response = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.10' }))

    expect(response.status).toBe(200)
    expect(await json(response)).toEqual({ ok: true })
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(response.headers.get('content-type')).toContain('application/json')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://api.resend.com/emails')
    expect(init.method).toBe('POST')
    const headers = new Headers(init.headers)
    expect(headers.get('authorization')).toBe('Bearer test_key')
    expect(headers.get('content-type')).toBe('application/json')

    const body = JSON.parse(String(init.body))
    expect(body.from).toBe('Portfolio Enquiry <onboarding@resend.dev>')
    expect(body.to).toEqual(['sknarengopi@gmail.com'])
    expect(body.reply_to).toBe('ravi.kumar@example.edu')
    expect(body.subject).toBe(
      'Website enquiry: Invitation: Faculty Development Programme',
    )
    expect(body.text).toContain('Name: Dr. A. Ravikumar')
    expect(body.text).toContain('Email: ravi.kumar@example.edu')
    expect(body.text).toContain('Subject: Invitation: Faculty Development Programme')
    expect(body.text).toContain(validPayload.message)
    expect(body.html).toContain('Dr. A. Ravikumar')
    expect(body.html).toContain(validPayload.message)
  })

  it('respects ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL and RESEND_API_URL overrides', async () => {
    vi.stubEnv('ENQUIRY_TO_EMAIL', 'owner@example.org')
    vi.stubEnv('ENQUIRY_FROM_EMAIL', 'Website <website@example.org>')
    vi.stubEnv('RESEND_API_URL', 'http://127.0.0.1:4599/emails')

    const response = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.11' }))

    expect(response.status).toBe(200)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('http://127.0.0.1:4599/emails')
    const body = JSON.parse(String(init.body))
    expect(body.to).toEqual(['owner@example.org'])
    expect(body.from).toBe('Website <website@example.org>')
  })

  it('escapes HTML in every field and keeps unicode intact', async () => {
    const payload = {
      name: `Ana <b>"García"</b> & 'Omit'`,
      email: 'ana@example.edu',
      subject: 'Session on <script>alert(1)</script> & OBE',
      message: 'Line one\nLine two with <img src=x onerror=alert(1)> & 🎓\nLine three',
    }
    const response = await handler.fetch(enquiryRequest(payload, { ip: '198.51.100.12' }))

    expect(response.status).toBe(200)
    const body = JSON.parse(String((fetchMock.mock.calls[0] as [string, RequestInit])[1].body))
    expect(body.html).not.toContain('<script>')
    expect(body.html).not.toContain('<img')
    expect(body.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(body.html).toContain('&lt;img src=x onerror=alert(1)&gt;')
    expect(body.html).toContain('&amp;')
    expect(body.html).toContain('&#39;Omit&#39;')
    expect(body.html).toContain('&quot;García&quot;')
    expect(body.html).toContain('Line one<br>Line two')
    expect(body.html).toContain('🎓')
    expect(body.text).toContain('Ana <b>"García"</b>')
    expect(body.text).toContain('🎓')
    expect(body.reply_to).toBe('ana@example.edu')
    expect(body.subject).toBe('Website enquiry: Session on <script>alert(1)</script> & OBE')
  })

  it('returns 405 for non-POST methods and does not call Resend', async () => {
    const response = await handler.fetch(enquiryRequest(undefined, { method: 'GET' }))

    expect(response.status).toBe(405)
    expect(response.headers.get('allow')).toBe('POST')
    expect(await json(response)).toEqual({ ok: false, error: 'Method not allowed' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('short-circuits the honeypot with a success response and no Resend call', async () => {
    const response = await handler.fetch(
      enquiryRequest({ ...validPayload, botcheck: 'I am a bot' }, { ip: '198.51.100.13' }),
    )

    expect(response.status).toBe(200)
    expect(await json(response)).toEqual({ ok: true })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('still succeeds for empty botcheck', async () => {
    const response = await handler.fetch(
      enquiryRequest({ ...validPayload, botcheck: '' }, { ip: '198.51.100.14' }),
    )

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('returns 400 with field errors for invalid submissions', async () => {
    const response = await handler.fetch(
      enquiryRequest({ name: 'A', email: 'nope', subject: 'x', message: 'short' }, { ip: '198.51.100.15' }),
    )

    expect(response.status).toBe(400)
    expect(response.headers.get('cache-control')).toBe('no-store')
    const body = await json(response)
    expect(body.ok).toBe(false)
    expect(Object.keys(body.errors as Record<string, string>).sort()).toEqual([
      'email',
      'message',
      'name',
      'subject',
    ])
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('returns 400 for malformed JSON', async () => {
    const response = await handler.fetch(
      enquiryRequest(undefined, { rawBody: '{"name": ', ip: '198.51.100.16' }),
    )

    expect(response.status).toBe(400)
    expect(await json(response)).toEqual({ ok: false, error: 'Invalid request.' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('returns 413 when content-length or body exceeds 10,000 bytes', async () => {
    const byHeader = await handler.fetch(
      enquiryRequest(validPayload, {
        ip: '198.51.100.17',
        headers: { 'content-length': '10001' },
      }),
    )
    const hugeMessage = 'm'.repeat(10_500)
    const byBody = await handler.fetch(
      enquiryRequest({ ...validPayload, message: hugeMessage }, { ip: '198.51.100.18' }),
    )

    expect(byHeader.status).toBe(413)
    expect(byBody.status).toBe(413)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rate limits an IP after 5 submissions in 10 minutes', async () => {
    for (let i = 0; i < 5; i += 1) {
      const ok = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.19' }))
      expect(ok.status).toBe(200)
    }
    const limited = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.19' }))

    expect(limited.status).toBe(429)
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0)
    expect(await json(limited)).toEqual({
      ok: false,
      error: 'Too many enquiries from this address. Please try again later.',
    })
    expect(fetchMock).toHaveBeenCalledTimes(5)
  })

  it('uses the first address from x-forwarded-for for rate limiting', async () => {
    for (let i = 0; i < 5; i += 1) {
      await handler.fetch(
        enquiryRequest(validPayload, {
          ip: `198.51.100.20, 10.0.0.${i}`,
        }),
      )
    }
    const limited = await handler.fetch(
      enquiryRequest(validPayload, { ip: '198.51.100.20, 10.0.0.99' }),
    )

    expect(limited.status).toBe(429)
  })

  it('returns 500 with a configuration message when RESEND_API_KEY is missing', async () => {
    vi.stubEnv('RESEND_API_KEY', '')

    const response = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.21' }))

    expect(response.status).toBe(500)
    expect(await json(response)).toEqual({
      ok: false,
      error: 'The enquiry form is not configured yet. Please email me directly.',
    })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('returns a generic 502 when Resend rejects and logs no personal data', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'Invalid `from` field', detail: 'secret-upstream' }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    const payload = {
      ...validPayload,
      name: 'Confidential Person',
      email: 'private.person@example.edu',
      message: 'My private medical enquiry details are inside this message.',
    }

    const response = await handler.fetch(enquiryRequest(payload, { ip: '198.51.100.22' }))

    expect(response.status).toBe(502)
    expect(await json(response)).toEqual({
      ok: false,
      error: 'Unable to send your enquiry right now. Please email me directly.',
    })
    const logged = JSON.stringify(errorSpy.mock.calls)
    expect(logged).not.toContain('Confidential Person')
    expect(logged).not.toContain('private.person@example.edu')
    expect(logged).not.toContain('private medical enquiry')
    expect(logged).not.toContain('secret-upstream')
    expect(errorSpy).toHaveBeenCalled()
  })

  it('returns 502 when the Resend request fails at the network layer', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'))

    const response = await handler.fetch(enquiryRequest(validPayload, { ip: '198.51.100.23' }))

    expect(response.status).toBe(502)
    expect(await json(response)).toEqual({
      ok: false,
      error: 'Unable to send your enquiry right now. Please email me directly.',
    })
    const logged = JSON.stringify(errorSpy.mock.calls)
    expect(logged).not.toContain('Dr. A. Ravikumar')
    expect(logged).not.toContain('ravi.kumar@example.edu')
  })
})
