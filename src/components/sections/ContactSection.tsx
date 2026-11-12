import { Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
    >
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
              className="group flex items-center gap-4 rounded-[6px] border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-blush/40 hover:bg-white/[0.07]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson/20 text-blush">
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
              className="group flex items-center gap-4 rounded-[6px] border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-blush/40 hover:bg-white/[0.07]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson/20 text-blush">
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

            <div className="flex items-center gap-4 rounded-[6px] border border-white/10 bg-white/[0.04] px-5 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson/20 text-blush">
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
      </div>
    </section>
  )
}
