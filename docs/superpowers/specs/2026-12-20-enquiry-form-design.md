# Enquiry Form — Design

Date: 2026-12-20
Status: Approved (approach + design)

## Intent

Visitors should be able to send an enquiry from the portfolio site. Submissions go
straight to the owner's email (`sknarengopi@gmail.com`). The website stores nothing:
no database, no server-side persistence, no client-side storage of form contents.

## Goals

- A "Send an Enquiry" form in the Contact section with Name, Email, Subject, Message.
- Client-side validation and accessible status feedback (sending / sent / error).
- Server-side validation, honeypot spam trap, payload size limit, best-effort rate limit.
- Email delivered via Resend REST API from a Vercel serverless function.
- No form body or PII written to logs.
- Works on the existing Vercel deployment with two env vars; Vite dev server proxies
  `/api/enquiry` to the same handler for local testing.

## Non-goals

- No database, no admin dashboard, no submission archive on the site.
- No file uploads, no autoresponder, no captcha widget (honeypot + rate limit only).
- No phone field.

## Anti-goals

- Storing enquiries in `localStorage`/`sessionStorage` or any backend store.
- Third-party form relay that retains submissions (e.g. Web3Forms default 3-year
  retention) — rejected in favour of direct email sending.
- Adding an npm mail SDK; the Resend REST call is a single `fetch`.

## Constraints

- Static Vite + React + TypeScript site, deployed on Vercel (`narendranathan.vercel.app`).
- Secrets live only in Vercel environment variables; nothing secret in client code.
- Resend free tier: sender `onboarding@resend.dev` may send to the account owner's own
  address, which is the only recipient this form uses. Upgrading later to a verified
  domain only means changing `ENQUIRY_FROM_EMAIL`.

## Approaches considered

| Option | Verdict |
|--------|---------|
| **A. Vercel function + Resend REST API** | **Chosen.** Site stores nothing; reliable API deliverability; no dependency; works without domain verification because recipient is the owner. |
| A2. Vercel function + Gmail SMTP | Rejected: needs `nodemailer` dependency and a Google App Password, and Google has tightened app-password/SMTP usage. |
| B. Form relay (Web3Forms / FormSubmit) | Rejected: services retain/process submissions on their side, contradicting the no-storage requirement. |
| C. `mailto:` form | Rejected: depends on a configured mail client; enquiries get lost. |

## Design

### Shared validation — `src/lib/enquiry.ts`

- `EnquiryInput` shape: `{ name, email, subject, message, botcheck? }`.
- `validateEnquiry(raw)` returns `{ ok: true, value }` with trimmed strings, or
  `{ ok: false, errors: Partial<Record<Field, string>> }`.
- Rules: name 2–100, email valid format ≤254, subject 2–150, message 10–5000 chars.
- Used by both the React form (pre-submit) and the serverless handler (authoritative).

### Serverless function — `api/enquiry.ts`

- Web-standard handler `POST(request: Request): Promise<Response>` (Vercel Node runtime).
- Only `POST` (else 405, `Allow: POST`).
- Rejects bodies over 10 KB (413) and malformed JSON (400).
- If `botcheck` is non-empty → return `200 { ok: true }` without sending (bots see success).
- Validates with `validateEnquiry`; 400 with field errors on failure.
- Best-effort in-memory rate limit per IP: 5 submissions / 10 minutes → 429.
- Builds a plain-text email with `Reply-To` = enquirer email, subject
  `Website enquiry: <subject>`, and sends via `POST https://api.resend.com/emails`
  (base URL overridable with `RESEND_API_URL` for tests) using `RESEND_API_KEY`.
- HTML body escapes all user content before interpolation.
- Env vars: `RESEND_API_KEY` (required), `ENQUIRY_TO_EMAIL` (default owner Gmail),
  `ENQUIRY_FROM_EMAIL` (default `Portfolio Enquiry <onboarding@resend.dev>`).
- Errors return generic JSON; logs contain status codes only, never field values.

### Frontend — `src/components/sections/EnquiryForm.tsx`

- Rendered inside `ContactSection` below the existing two-column intro/cards grid,
  as a dark glass panel matching the navy/blush/crimson palette.
- Fields: Name, Email, Subject, Message; hidden honeypot input (not focusable,
  `aria-hidden`, `tabIndex={-1}`, `autoComplete="off"`).
- Client-side validation on submit using `validateEnquiry`; inline field errors with
  `aria-invalid` / `aria-describedby`; status region with `aria-live="polite"`.
- States: idle → sending (button disabled) → success (confirmation + cleared fields)
  or error (message with a `mailto:` fallback link).
- Note under the form: "Your details are sent directly to my email and are not stored
  on this website."
- `fetch('/api/enquiry', { method: 'POST', headers, body: JSON.stringify(payload) })`.

### Local dev — `vite.config.ts`

- Small dev-only plugin intercepts `POST /api/enquiry` and invokes the same handler
  so `npm run dev` can exercise the full path without `vercel dev`.

### Tests — Vitest

- `tests/enquiry-validation.test.ts` — validation rules and trimming.
- `tests/enquiry-handler.test.ts` — 405, honeypot short-circuit, 400 invalid,
  413 oversized, 200 valid + exact Resend request payload/headers, 429 rate limit,
  502 upstream failure, 500 missing key; asserts no field values are logged.

## Builder notes / left to implementation

- Exact env values must be supplied by the owner in Vercel (`RESEND_API_KEY` from
  resend.com; recipient defaults to `sknarengopi@gmail.com`).
- End-to-end delivery needs one real submission after the key is set; locally the
  Resend call is verified against a stub via `RESEND_API_URL`.
