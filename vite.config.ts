import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ENQUIRY_ENV_KEYS = [
  'RESEND_API_KEY',
  'ENQUIRY_TO_EMAIL',
  'ENQUIRY_FROM_EMAIL',
  'RESEND_API_URL',
] as const

type EnquiryEnvKey = (typeof ENQUIRY_ENV_KEYS)[number]
type EnquiryEnv = Partial<Record<EnquiryEnvKey, string>>

// Remembers the values this middleware last wrote into process.env so they can
// be told apart from genuine shell-provided variables across Vite's in-process
// server restarts.
const globalStore = globalThis as typeof globalThis & {
  __enquiryAppliedEnv?: EnquiryEnv
}

function readEnvFiles(root: string): Record<string, string> {
  const result: Record<string, string> = {}
  // Applied low → high precedence; later files override earlier ones.
  const files = ['.env', '.env.local', '.env.development', '.env.development.local']

  for (const name of files) {
    const filePath = resolve(root, name)
    if (!existsSync(filePath)) continue

    for (const line of readFileSync(filePath, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
      if (!match) continue
      const key = match[1] as string
      let value = (match[2] as string).trim()
      if (
        value.length >= 2 &&
        ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'")))
      ) {
        value = value.slice(1, -1)
      }
      result[key] = value
    }
  }

  return result
}

function syncEnquiryEnv(root: string) {
  const fileEnv = readEnvFiles(root)
  const applied = globalStore.__enquiryAppliedEnv ?? {}
  const nextApplied: EnquiryEnv = {}

  for (const key of ENQUIRY_ENV_KEYS) {
    const current = process.env[key]
    // A value equal to what we wrote last time is ours, not a shell override.
    const isSelfSet = current !== undefined && current === applied[key]
    const external = current !== undefined && !isSelfSet ? current : ''
    // In local dev, .env / .env.local values are authoritative; a real shell
    // variable is only used when no file defines the key.
    const value = (fileEnv[key] ?? '').trim() || external.trim()

    if (value) {
      process.env[key] = value
      nextApplied[key] = value
    } else {
      delete process.env[key]
    }
  }

  globalStore.__enquiryAppliedEnv = nextApplied
}

function enquiryDevApi(): Plugin {
  return {
    name: 'enquiry-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', async (req, res) => {
        try {
          // Re-read .env files per request so edits take effect after Vite's
          // in-process restart (process.env would otherwise keep stale values).
          syncEnquiryEnv(server.config.root)

          const method = req.method ?? 'GET'
          const hasBody = method !== 'GET' && method !== 'HEAD'
          const chunks: Uint8Array[] = []

          if (hasBody) {
            for await (const chunk of req) {
              chunks.push(
                typeof chunk === 'string'
                  ? new TextEncoder().encode(chunk)
                  : new Uint8Array(chunk as Uint8Array),
              )
            }
          }

          const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0)
          const merged = new Uint8Array(total)
          let offset = 0
          for (const chunk of chunks) {
            merged.set(chunk, offset)
            offset += chunk.length
          }

          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) {
            if (typeof value === 'string') headers.set(key, value)
            else if (Array.isArray(value)) headers.set(key, value.join(', '))
          }

          const request = new Request('http://localhost/api/enquiry', {
            method,
            headers,
            body: hasBody ? merged : undefined,
          })

          const mod = await server.ssrLoadModule('/api/enquiry.ts')
          const response: Response = await mod.default.fetch(request)

          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(await response.text())
        } catch (error) {
          console.error(
            'Enquiry dev API failed:',
            error instanceof Error ? error.message : 'unknown error',
          )
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Unable to send enquiry.' }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), enquiryDevApi()],
})
