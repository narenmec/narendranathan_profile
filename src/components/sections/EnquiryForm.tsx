import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { CheckCircle2, ChevronDown, ChevronUp, Loader2, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import {
  ENQUIRY_LIMITS,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from '../../lib/enquiry'

type Status = 'idle' | 'sending' | 'success' | 'error'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  botcheck: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
}

const fieldOrder: EnquiryField[] = ['name', 'email', 'subject', 'message']

function fieldClass(hasError: boolean) {
  return [
    'w-full rounded-[10px] border bg-navy-deep/60 px-4 py-3 text-[0.9375rem] text-white',
    'placeholder:text-white/30 outline-none transition',
    hasError
      ? 'border-rose-300/70 focus:border-rose-200 focus:ring-2 focus:ring-rose-300/25'
      : 'border-white/15 focus:border-blush/60 focus:ring-2 focus:ring-blush/25',
  ].join(' ')
}

export function EnquiryForm() {
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const nameInputRef = useRef<HTMLInputElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) nameInputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  function toggleForm() {
    if (isOpen) {
      setIsOpen(false)
      return
    }
    if (status === 'success') {
      setStatus('idle')
      setServerError('')
      setErrors({})
    }
    setIsOpen(true)
  }

  function update(field: keyof FormState) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setForm((prev) => ({ ...prev, [field]: value }))

      if (field !== 'botcheck' && errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
      if (status === 'error') {
        setStatus('idle')
        setServerError('')
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const validation = validateEnquiry(form)
    if (!validation.ok) {
      setErrors(validation.errors)
      setServerError('')
      setStatus('idle')
      const firstInvalid = fieldOrder.find((field) => validation.errors[field])
      if (firstInvalid) document.getElementById(`enquiry-${firstInvalid}`)?.focus()
      return
    }

    setErrors({})
    setServerError('')
    setStatus('sending')

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...validation.value,
          botcheck: form.botcheck,
        }),
      })

      let data: { ok?: boolean; error?: string; errors?: EnquiryErrors } = {}
      try {
        data = await response.json()
      } catch {
        data = {}
      }

      if (response.ok && data.ok) {
        setForm(emptyForm)
        setStatus('success')
        setIsOpen(false)
        return
      }

      if (data.errors) setErrors(data.errors)
      setServerError(
        data.error ?? 'Unable to send your enquiry right now. Please email me directly.',
      )
      setStatus('error')
    } catch {
      setServerError(
        'Could not reach the server. Please check your connection or email me directly.',
      )
      setStatus('error')
    }
  }

  const showSuccess = status === 'success' && !isOpen

  return (
    <div className="mt-12 sm:mt-14">
      <div className="relative overflow-hidden rounded-[16px] border border-white/10 bg-white/[0.05] p-5 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] sm:p-8">
        <div
          className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-crimson/15 blur-[90px]"
          aria-hidden="true"
        />

        <h3 className="relative">
          <button
            type="button"
            onClick={toggleForm}
            aria-expanded={isOpen}
            aria-controls="enquiry-form-panel"
            className="group flex w-full items-start justify-between gap-4 text-left"
          >
            <span className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-blush">
                <Send size={14} aria-hidden="true" />
                Enquiry Form
              </span>
              <span className="mt-3 block text-[1.5rem] font-semibold leading-tight text-white transition-colors group-hover:text-blush">
                Send an Enquiry
              </span>
              <span className="mt-2 block max-w-[560px] text-[0.9375rem] font-light leading-[1.65] text-white/65">
                {isOpen
                  ? 'Share a few details and I will get back to you by email.'
                  : 'Have a question or an invitation? Click here to open the enquiry form.'}
              </span>
            </span>
            <span
              className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-blush transition-colors group-hover:border-blush/50 group-hover:bg-white/[0.12]"
              aria-hidden="true"
            >
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </button>
        </h3>

        <div id="enquiry-form-panel" hidden={!isOpen} className="relative">
          {isOpen && (
            <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1.5 block text-[0.8rem] font-medium text-white/80"
                  >
                    Name <span className="text-blush" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={ENQUIRY_LIMITS.name}
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className={fieldClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="enquiry-name-error" className="mt-1.5 text-[0.8125rem] text-rose-200">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1.5 block text-[0.8rem] font-medium text-white/80"
                  >
                    Email <span className="text-blush" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={ENQUIRY_LIMITS.email}
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                    className={fieldClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="enquiry-email-error" className="mt-1.5 text-[0.8125rem] text-rose-200">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-subject"
                  className="mb-1.5 block text-[0.8rem] font-medium text-white/80"
                >
                  Subject <span className="text-blush" aria-hidden="true">*</span>
                </label>
                <input
                  id="enquiry-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={ENQUIRY_LIMITS.subject}
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="e.g. Invitation for a faculty session"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'enquiry-subject-error' : undefined}
                  className={fieldClass(Boolean(errors.subject))}
                />
                {errors.subject && (
                  <p id="enquiry-subject-error" className="mt-1.5 text-[0.8125rem] text-rose-200">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-1.5 block text-[0.8rem] font-medium text-white/80"
                >
                  Message <span className="text-blush" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={ENQUIRY_LIMITS.message}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell me briefly how I can help."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                  className={`${fieldClass(Boolean(errors.message))} resize-y`}
                />
                {errors.message && (
                  <p id="enquiry-message-error" className="mt-1.5 text-[0.8125rem] text-rose-200">
                    {errors.message}
                  </p>
                )}
              </div>

              <div
                className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="enquiry-botcheck">Leave this field empty</label>
                <input
                  id="enquiry-botcheck"
                  name="botcheck"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.botcheck}
                  onChange={update('botcheck')}
                />
              </div>

              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-[10px] border border-rose-300/35 bg-rose-400/10 px-4 py-3 text-[0.9375rem] leading-[1.55] text-rose-50"
                >
                  <p>{serverError}</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-block font-medium underline underline-offset-2 hover:text-white"
                  >
                    Email {profile.email}
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <Send size={16} aria-hidden="true" />
                  )}
                  {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                </button>
                <p className="max-w-[420px] text-[0.8125rem] leading-[1.5] text-white/55">
                  Your details are sent directly to my email and are not stored on this website.
                </p>
              </div>
            </form>
          )}
        </div>

        {showSuccess && (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            className="relative mt-6 flex flex-col gap-4 rounded-[10px] border border-emerald-300/30 bg-emerald-400/10 px-4 py-4 text-[0.9375rem] leading-[1.55] text-emerald-50 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>Thank you — your enquiry has been sent. I will reply to you by email.</span>
            </span>
            <button
              type="button"
              onClick={toggleForm}
              className="btn shrink-0 border border-white/25 bg-white/10 !text-white hover:bg-white/20"
            >
              Send another enquiry
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
