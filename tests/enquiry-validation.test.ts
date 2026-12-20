import { describe, expect, it } from 'vitest'
import { validateEnquiry } from '../src/lib/enquiry'

const valid = {
  name: '  Dr. A. Ravikumar  ',
  email: '  ravi.kumar@example.edu  ',
  subject: '  Invitation: Faculty Development Programme  ',
  message: '  Could you deliver a session on OBE attainment for our faculty?  ',
}

describe('validateEnquiry', () => {
  it('accepts a valid payload and trims every field', () => {
    const result = validateEnquiry(valid)

    expect(result).toEqual({
      ok: true,
      value: {
        name: 'Dr. A. Ravikumar',
        email: 'ravi.kumar@example.edu',
        subject: 'Invitation: Faculty Development Programme',
        message: 'Could you deliver a session on OBE attainment for our faculty?',
      },
    })
  })

  it('rejects non-object input', () => {
    expect(validateEnquiry(null).ok).toBe(false)
    expect(validateEnquiry('hello').ok).toBe(false)
  })

  it('reports every missing field', () => {
    const result = validateEnquiry({})

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(Object.keys(result.errors).sort()).toEqual([
        'email',
        'message',
        'name',
        'subject',
      ])
    }
  })

  it('rejects names shorter than 2 characters or longer than 100', () => {
    const tooShort = validateEnquiry({ ...valid, name: 'A' })
    const tooLong = validateEnquiry({ ...valid, name: 'x'.repeat(101) })

    expect(tooShort.ok).toBe(false)
    expect(tooLong.ok).toBe(false)
  })

  it('accepts a 2-character name and a 100-character unicode name', () => {
    expect(validateEnquiry({ ...valid, name: 'Jo' }).ok).toBe(true)
    expect(validateEnquiry({ ...valid, name: 'é'.repeat(100) }).ok).toBe(true)
  })

  it.each([
    'not-an-email',
    'a@b',
    'a b@c.com',
    'a@b.c',
    'a@b.com\nBcc: victim@example.com',
  ])('rejects invalid email %j', (email) => {
      const result = validateEnquiry({ ...valid, email })

      expect(result.ok).toBe(false)
      if (!result.ok) expect(result.errors.email).toMatch(/valid email/i)
    },
  )

  it('accepts a 254-character email and rejects 255', () => {
    const local = 'a'.repeat(242)
    const email254 = `${local}@example.com`
    const email255 = `${local}b@example.com`
    expect(email254.length).toBe(254)

    expect(validateEnquiry({ ...valid, email: email254 }).ok).toBe(true)
    expect(validateEnquiry({ ...valid, email: email255 }).ok).toBe(false)
  })

  it('rejects subjects outside 2-150 characters and multi-line subjects', () => {
    expect(validateEnquiry({ ...valid, subject: 'x' }).ok).toBe(false)
    expect(validateEnquiry({ ...valid, subject: 'x'.repeat(151) }).ok).toBe(false)
    expect(validateEnquiry({ ...valid, subject: 'x'.repeat(150) }).ok).toBe(true)

    const injected = validateEnquiry({ ...valid, subject: 'Hello\r\nBcc: victim@example.com' })
    expect(injected.ok).toBe(false)
    if (!injected.ok) expect(injected.errors.subject).toMatch(/single line/i)
  })

  it('rejects messages outside 10-5000 characters', () => {
    expect(validateEnquiry({ ...valid, message: '123456789' }).ok).toBe(false)
    expect(validateEnquiry({ ...valid, message: '1234567890' }).ok).toBe(true)
    expect(validateEnquiry({ ...valid, message: 'm'.repeat(5000) }).ok).toBe(true)
    expect(validateEnquiry({ ...valid, message: 'm'.repeat(5001) }).ok).toBe(false)
  })

  it('accepts multi-line messages and emoji', () => {
    const message = 'Line one.\nLine two with emoji 🎓 and <b>tags</b>.'
    const result = validateEnquiry({ ...valid, message })

    expect(result.ok).toBe(true)
    if (result.ok) expect(result.value.message).toBe(message)
  })

  it('treats whitespace-only fields as empty', () => {
    const result = validateEnquiry({
      name: '   ',
      email: '   ',
      subject: '   ',
      message: '              ',
    })

    expect(result.ok).toBe(false)
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual([
      'email',
      'message',
      'name',
      'subject',
    ])
  })
})
