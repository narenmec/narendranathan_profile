import { profile } from '../../data/profile'

export function HeroSection() {
  return (
    <section id="home" className="bg-white pb-8 pt-[112px]">
      <div className="hero-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_clamp(300px,30vw,433px)] lg:gap-0">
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

          <div className="mx-auto w-full max-w-[433px] min-w-0 lg:mx-0">
            <img
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width={866}
              height={1236}
              fetchPriority="high"
              className="aspect-[433/618] w-full rounded-[6px] object-cover object-top"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
