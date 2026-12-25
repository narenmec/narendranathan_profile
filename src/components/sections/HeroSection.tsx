import { Download } from 'lucide-react'
import { profile } from '../../data/profile'

export function HeroSection() {
  return (
    <section id="home" className="section-white pb-8 pt-[112px]">
      <div className="hero-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_clamp(280px,28vw,360px)] lg:items-stretch lg:gap-0">
          <div className="min-w-0 lg:pr-[60px]">
            <h1 className="hero-enter text-[2.5rem] font-semibold leading-[1.22] tracking-[-0.022em] text-ink max-lg:text-[2.15rem] max-sm:text-[1.85rem]">
              {profile.name}
            </h1>

            <p className="hero-enter hero-enter-delay-1 mt-5 max-w-[610px] text-[1.17rem] font-light leading-[1.6] text-body">
              {profile.designation}
            </p>

            <p className="hero-enter hero-enter-delay-1 mt-4 text-[0.9375rem] font-light leading-[1.6] text-body">
              {profile.qualifications}
            </p>

            <p className="hero-enter hero-enter-delay-2 mt-4 max-w-[602px] text-[0.9375rem] font-light leading-[1.6] text-body">
              {profile.intro}
            </p>

            <ul className="hero-enter hero-enter-delay-2 mt-5 list-disc space-y-1.5 pl-5 text-[0.9375rem] font-light leading-[1.6] text-body marker:text-body">
              {profile.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="hero-enter hero-enter-delay-3 mt-6 flex flex-wrap gap-2">
              <a href="#contact" className="btn btn-primary">
                Contact Me
              </a>
              <a
                href="/Dr_Narendranathan_SK_Resume.pdf"
                download="Dr_Narendranathan_SK_Resume.pdf"
                className="btn btn-navy"
              >
                <Download size={16} strokeWidth={1.9} aria-hidden="true" />
                Download Resume
              </a>
              <a href={`tel:${profile.phoneHref}`} className="btn btn-outline">
                Call Now
              </a>
            </div>

            <dl className="hero-enter hero-enter-delay-4 mt-8 grid max-w-[610px] grid-cols-1 gap-x-8 gap-y-5 text-[0.9375rem] sm:grid-cols-[1.45fr_1fr_1fr]">
              <div className="min-w-0">
                <dt className="font-semibold text-body">Email</dt>
                <dd className="mt-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-link break-all font-bold"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-body">Phone</dt>
                <dd className="mt-2.5 text-body">
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="transition-colors hover:text-crimson"
                  >
                    {profile.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-body">Location</dt>
                <dd className="mt-2.5 text-body">{profile.location}</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] min-w-0 lg:ml-auto lg:mr-0 lg:max-w-none lg:h-full">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[24px] bg-[radial-gradient(closest-side,rgba(218,27,46,0.14),transparent_100%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-5 -right-5 size-32 rounded-full bg-[radial-gradient(closest-side,rgba(249,210,214,0.7),transparent_100%)] blur-xl"
              aria-hidden="true"
            />
            <picture className="contents">
              <source
                type="image/webp"
                srcSet="/narendranathan-portrait-480.webp 480w, /narendranathan-portrait-720.webp 720w, /narendranathan-portrait.webp 866w"
                sizes="(min-width: 1024px) 360px, 300px"
              />
              <img
                src={profile.portrait}
                alt={`${profile.name}, Controller of Examinations at Agni College of Technology (Autonomous), Chennai`}
                width={866}
                height={1236}
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-[10px] object-cover object-top shadow-[0_28px_60px_-32px_rgba(97,25,37,0.5)] ring-1 ring-white/70 lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:w-full"
              />
            </picture>
          </div>
        </div>

      </div>
    </section>
  )
}
