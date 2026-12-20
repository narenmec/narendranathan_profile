# Enquiry Form Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a contact-section enquiry form that emails submissions directly to the owner through a Vercel serverless function and Resend, storing nothing on the website.

**Architecture:** Shared validation in `src/lib/enquiry.ts`; a Web-standard POST handler in `api/enquiry.ts` that validates, rate-limits, and calls the Resend REST API with `fetch`; a React form panel in the Contact section; a Vite dev middleware so the same handler runs locally.

**Tech Stack:** React 19 + TypeScript + Vite 6 + Tailwind v4, Vercel Functions (Node runtime, Web `Request`/`Response`), Resend REST API, Vitest for unit tests, headless Chrome + local stub for E2E.

**Spec:** `docs/superpowers/specs/2026-12-20-enquiry-form-design.md`

## Global Constraints

- Never persist submissions: no DB, no files, no `localStorage`/`sessionStorage`.
- Never log field values; logs contain status codes / error codes only.
- Secrets only in env vars: `RESEND_API_KEY` (required), `ENQUIRY_TO_EMAIL` (default `sknarengopi@gmail.com`), `ENQUIRY_FROM_EMAIL` (default `Portfolio Enquiry <onboarding@resend.dev>`), `RESEND_API_URL` (default `https://api.resend.com/emails`, test/dev stub override).
- Validation limits: name 2–100, email regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` and ≤254, subject 2–150, message 10–5000; body ≤ 10,000 bytes; 5 submissions / 10 minutes / IP.
- URLs in code are ASCII and written `https://api.resend.com/emails`; existing site palette/classes reused; no new runtime dependencies (only `vitest` devDependency).
- All commits are omitted: workspace is not a git repository.

## Review Focus

- **Unicode / long input:** names with accents/emoji, 100-char names, 5000-char messages with newlines must validate and render escaped in the email HTML.
- **Header injection:** CR/LF in subject or email must be rejected or stripped before becoming email headers.
- **Honeypot filled:** response must look like success (200 `{ok:true}`) with zero Resend calls.
- **Resend non-2xx / network failure:** return 502 with generic message; no upstream body echoed to client.
- **Double submit / offline:** button disabled while sending; network failure shows error with `mailto:` fallback.
- **PII in logs:** spy on `console.*` during handler error paths; no field values appear.

---

### Task 1: Shared validation module

**Files:**
- Create: `src/lib/enquiry.ts`
- Create: `tests/enquiry-validation.test.ts`
- Modify: `package.json` (add `vitest` devDependency, `"test": "vitest run"`)
- Create: `vitest.config.ts`

**Interfaces:**
- Produces:
  - `type EnquiryField = 'name' | 'email' | 'subject' | 'message'`
  - `interface EnquiryValue { name: string; email: string; subject: string; message: string }`
  - `type EnquiryErrors = Partial<Record<EnquiryField, string>>`
  - `type EnquiryValidation = { ok: true; value: EnquiryValue } | { ok: false; errors: EnquiryErrors }`
  - `function validateEnquiry(raw: unknown): EnquiryValidation`
  - `const ENQUIRY_LIMITS: { name: 100; email: 254; subject: 150; message: 5000; nameMin: 2; subjectMin: 2; messageMin: 10 }`

- [ ] **Step 1: Install Vitest and add config/script**

`npm i -D vitest`, `vitest.config.ts` with `test: { environment: 'node', include: ['tests/**/*.test.ts'] }`, script `"test": "vitest run"`.

- [ ] **Step 2: Write failing tests** covering: valid trimmed payload; non-object input; missing fields; name 1 char / 101 chars; bad emails (`a@b`, `a b@c.com`, `a@b.c`); subject 1 / 151; message 9 / 5001; whitespace-only values; CR/LF/LF in email rejected; newline in subject accepted (header safety handled by handler) or rejected — choose reject CR/LF in subject with message "Subject must be a single line".

- [ ] **Step 3: Run `npm test`** — expect failure (module missing).

- [ ] **Step 4: Implement `src/lib/enquiry.ts`**: coerce non-string to `''`, trim, validate, return typed result. Error copy:
  - name: `Please enter your name (2–100 characters).`
  - email: `Please enter a valid email address.`
  - subject: `Please enter a subject (2–150 characters).` / `Subject must be a single line.`
  - message: `Please enter a message of at least 10 characters.` / `Message is too long (maximum 5000 characters).`

- [ ] **Step 5: Run `npm test`** — expect PASS.

### Task 2: Enquiry email + serverless handler

**Files:**
- Create: `api/enquiry.ts`
- Create: `tests/enquiry-handler.test.ts`

**Interfaces:**
- Consumes `validateEnquiry`, `EnquiryValue` from `../src/lib/enquiry`.
- Produces default export `handler(request: Request): Promise<Response>`.
- Env: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `RESEND_API_URL`.

Handler contract:
- Non-POST → 405, `Allow: POST`, JSON `{ ok: false, error: 'Method not allowed' }`.
- `content-length` > 10000 or body > 10000 bytes → 413 `{ ok: false, error: 'Request is too large.' }`.
- Invalid JSON → 400 `{ ok: false, error: 'Invalid request.' }`.
- `botcheck` non-empty string → 200 `{ ok: true }`, no Resend call.
- Rate limit exceeded for IP (first `x-forwarded-for` entry, max 5 per 10 min) → 429 with `Retry-After` seconds.
- Validation failure → 400 `{ ok: false, errors }`.
- Missing `RESEND_API_KEY` → 500 `{ ok: false, error: 'The enquiry form is not configured yet. Please email me directly.' }`.
- Resend response not ok or fetch throws → 502 `{ ok: false, error: 'Unable to send your enquiry right now. Please email me directly.' }`.
- Success → 200 `{ ok: true }`, `Cache-Control: no-store` on all responses, `Content-Type: application/json`.
- Resend request: `POST RESEND_API_URL` headers `Authorization: Bearer <key>`, `Content-Type: application/json`; body `{ from, to: [owner], reply_to: enquirerEmail, subject: 'Website enquiry: <subject>', text, html }`; text includes Name/Email/Subject/Message; html escapes `& < > " '` and converts newlines to `<br>`.

- [ ] **Step 1: Write failing handler tests** with `vi.stubGlobal('fetch', ...)` and unique `x-forwarded-for` IPs per test; spy on `console.error` to assert no PII. Cover the Review Focus cases above.
- [ ] **Step 2: Run tests** — expect FAIL (module missing).
- [ ] **Step 3: Implement `api/enquiry.ts`** (module-level `Map<string, number[]>` limiter; export nothing else needed).
- [ ] **Step 4: Run tests** — expect PASS.

### Task 3: Vite dev middleware for `/api/enquiry`

**Files:**
- Modify: `vite.config.ts`, `tsconfig.node.json` (add `"DOM"` to `lib`)

- [ ] **Step 1:** Add `enquiryDevApi()` plugin: `configureServer` intercepts `/api/enquiry`, buffers request body, builds a Web `Request`, loads `/api/enquiry.ts` via `server.ssrLoadModule`, writes `Response` status/headers/body to Node `res`. Non-POST delegates to handler (405).
- [ ] **Step 2:** `npm run build` must still pass (`tsc -b`).

### Task 4: Enquiry form UI + Contact integration

**Files:**
- Create: `src/components/sections/EnquiryForm.tsx`
- Modify: `src/components/sections/ContactSection.tsx`

- [ ] **Step 1:** Build `EnquiryForm` with controlled fields (name, email, subject, message, hidden `botcheck`), client `validateEnquiry`, POST `/api/enquiry`, states idle/sending/success/error, success panel with `role="status"`, error panel `role="alert"` + `mailto:` fallback link to `profile.email`, privacy note "Your details are sent directly to my email and are not stored on this website.", accessible labels + `aria-invalid`/`aria-describedby` + `aria-live="polite"`.
- [ ] **Step 2:** Render `<EnquiryForm />` inside `ContactSection` below the existing grid (`mt-12`/`mt-14`), styled as a glass panel matching navy/blush palette.
- [ ] **Step 3:** `npm run build` passes.
- [ ] **Step 4:** E2E with headless Chrome + dev server + stub Resend server (`RESEND_API_URL=http://127.0.0.1:4599/emails`, `RESEND_API_KEY=test_key`): valid submit shows success, clears fields, stub receives 1 email with reply_to enquirer; invalid submit shows inline errors and stub receives 0; honeypot submission shows success with 0 calls; stub 500 → error alert with mailto fallback.

### Task 5: Env example, docs, final QA

**Files:**
- Create: `.env.example`
- Modify: `.gitignore` (`.env`, `.vercel`), `README.md`, `FINAL_SUMMARY.txt`

- [ ] **Step 1:** `.env.example` documents `RESEND_API_KEY=`, `ENQUIRY_TO_EMAIL=sknarengopi@gmail.com`, `ENQUIRY_FROM_EMAIL=Portfolio Enquiry <onboarding@resend.dev>`; `.gitignore` adds `.env`, `.vercel`.
- [ ] **Step 2:** README section "Enquiry Form (no database)" with Resend signup/env vars/Vercel redeploy/local dev instructions and data-flow statement.
- [ ] **Step 3:** FINAL_SUMMARY item 12.
- [ ] **Step 4:** `npm test` and `npm run build` pass; desktop (1440) + mobile (390) screenshots of Contact section reviewed; no horizontal overflow.
