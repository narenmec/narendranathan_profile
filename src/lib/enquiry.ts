export type EnquiryField = 'name' | 'email' | 'subject' | 'message'

export interface EnquiryValue {
  name: string
  email: string
  subject: string
  message: string
}

export type EnquiryErrors = Partial<Record<EnquiryField, string>>

export type EnquiryValidation =
  | { ok: true; value: EnquiryValue }
  | { ok: false; errors: EnquiryErrors }

export const ENQUIRY_LIMITS = {
  name: 100,
  nameMin: 2,
  email: 254,
  subject: 150,
  subjectMin: 2,
  message: 5000,
  messageMin: 10,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key]
  return typeof value === 'string' ? value.trim() : ''
}

export function validateEnquiry(raw: unknown): EnquiryValidation {
  const source =
    raw !== null && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}

  const name = readString(source, 'name')
  const email = readString(source, 'email')
  const subject = readString(source, 'subject')
  const message = readString(source, 'message')

  const errors: EnquiryErrors = {}

  if (name.length < ENQUIRY_LIMITS.nameMin || name.length > ENQUIRY_LIMITS.name) {
    errors.name = 'Please enter your name (2-100 characters).'
  }

  if (
    email.length === 0 ||
    email.length > ENQUIRY_LIMITS.email ||
    !EMAIL_PATTERN.test(email)
  ) {
    errors.email = 'Please enter a valid email address.'
  }

  if (/[\r\n]/.test(subject)) {
    errors.subject = 'Subject must be a single line.'
  } else if (
    subject.length < ENQUIRY_LIMITS.subjectMin ||
    subject.length > ENQUIRY_LIMITS.subject
  ) {
    errors.subject = 'Please enter a subject (2-150 characters).'
  }

  if (message.length < ENQUIRY_LIMITS.messageMin) {
    errors.message = 'Please enter a message of at least 10 characters.'
  } else if (message.length > ENQUIRY_LIMITS.message) {
    errors.message = 'Message is too long (maximum 5000 characters).'
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return { ok: true, value: { name, email, subject, message } }
}
