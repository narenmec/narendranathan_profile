import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span className="grid size-9 place-items-center rounded-[8px] bg-[linear-gradient(150deg,#e8303f_0%,#c41426_100%)] text-[0.82rem] font-semibold text-white shadow-[0_6px_14px_-8px_rgba(182,17,34,0.7)]">
                SKN
              </span>
              <span className="text-[0.98rem] font-semibold tracking-[-0.01em]">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 max-w-[420px] text-[0.875rem] font-light leading-[1.7] text-white/60">
              Controller of Examinations | Academic Leader | Digital
              Transformation Specialist.
            </p>
            <p className="mt-2 max-w-[420px] text-[0.8rem] font-light leading-[1.7] text-white/40">
              M.E., MBA, Ph.D. in Mechanical Engineering · Chennai, Tamil Nadu
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/40">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.875rem] font-light text-white/70 transition-colors hover:text-blush"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/40">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-[0.875rem] font-light">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 break-all text-white/70 transition-colors hover:text-blush"
                >
                  <Mail size={14} aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-blush"
                >
                  <Phone size={14} aria-hidden="true" />
                  {profile.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/70">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.78rem] font-light text-white/40">
            © {year} Dr. Narendranathan S K. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-white/60 transition-colors hover:text-blush"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
