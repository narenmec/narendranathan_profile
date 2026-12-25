import { Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'
import { EnquiryForm } from './EnquiryForm'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 dot-grid opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-0 size-[420px] rounded-full bg-crimson/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 size-[360px] rounded-full bg-blush/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-blush">
              <Sparkles size={14} aria-hidden="true" />
              Get in touch
            </p>

            <h2 className="section-title-light mt-4">Let&apos;s Connect</h2>

            <p className="mt-5 max-w-[520px] text-[0.9375rem] font-light leading-[1.7] text-white/70">
              For academic collaborations, examination governance consultations,
              institutional digital transformation, or research conversations,
              reach out directly.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="btn border border-white/25 bg-white/5 !text-white hover:bg-white/10"
              >
                <Phone size={16} aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          <div className="grid gap-3 self-center">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-[12px] border border-white/10 bg-white/[0.05] px-5 py-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blush/40 hover:bg-white/[0.08]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-crimson/20 text-blush ring-1 ring-white/10">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-white/50">
                  Email
                </span>
                <span className="mt-0.5 block break-all text-[0.9375rem] font-medium text-white">
                  {profile.email}
                </span>
              </span>
            </a>

            <a
              href={`tel:${profile.phoneHref}`}
              className="group flex items-center gap-4 rounded-[12px] border border-white/10 bg-white/[0.05] px-5 py-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blush/40 hover:bg-white/[0.08]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-crimson/20 text-blush ring-1 ring-white/10">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-white/50">
                  Phone
                </span>
                <span className="mt-0.5 block text-[0.9375rem] font-medium text-white">
                  {profile.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/drnarendranathansk/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-[12px] border border-white/10 bg-white/[0.05] px-5 py-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blush/40 hover:bg-white/[0.08]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-crimson/20 text-blush ring-1 ring-white/10">
                <Linkedin size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-white/50">
                  LinkedIn
                </span>
                <span className="mt-0.5 block break-words text-[0.9375rem] font-medium text-white">
                  linkedin.com/<wbr />in/<wbr />drnarendranathansk
                </span>
                <span className="sr-only">
                  {' '}
                  — Dr. Narendranathan S K on LinkedIn (opens in a new tab)
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-[12px] border border-white/10 bg-white/[0.05] px-5 py-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.9)]">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-crimson/20 text-blush ring-1 ring-white/10">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.72rem] uppercase tracking-[0.14em] text-white/50">
                  Location
                </span>
                <span className="mt-0.5 block text-[0.9375rem] font-medium text-white">
                  {profile.location}
                </span>
              </span>
            </div>
          </div>
        </div>

        <EnquiryForm />
      </div>
    </section>
  )
}
