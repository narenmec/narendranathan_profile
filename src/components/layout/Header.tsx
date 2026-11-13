import { useEffect, useState } from 'react'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'

function isSectionActive(active: string, href: string) {
  return active === href
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      if (window.scrollY < 240) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navigation.map((item) => item.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-40% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? 'border-black/5 bg-white/95 shadow-[0_8px_30px_rgba(31,30,30,0.06)] backdrop-blur-md'
          : 'border-transparent bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="hero-shell flex h-[72px] items-center justify-between gap-4 lg:pr-[60px]">
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-2.5"
          aria-label={`${profile.name} — back to top`}
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-[linear-gradient(150deg,#e8303f_0%,#c41426_100%)] text-[0.82rem] font-semibold tracking-tight text-white shadow-[0_6px_14px_-8px_rgba(182,17,34,0.7),inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-200 group-hover:scale-[1.04]">
            SKN
          </span>
          <span className="truncate text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">
            Dr. Narendranathan S K
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isSectionActive(active, item.href) ? 'true' : undefined}
              className={`relative rounded px-2.5 py-2 text-[0.82rem] font-normal transition-colors duration-200 hover:text-crimson ${
                isSectionActive(active, item.href)
                  ? 'text-crimson'
                  : 'text-body'
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-2.5 -bottom-0.5 h-px bg-crimson transition-opacity ${
                  isSectionActive(active, item.href)
                    ? 'opacity-100'
                    : 'opacity-0'
                }`}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <a href="#contact" className="btn btn-primary !min-h-9 !px-4 !py-1.5">
            Contact Me
          </a>
        </div>

        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center rounded-md text-ink transition-colors hover:bg-paper hover:text-crimson lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={`overflow-hidden border-t border-black/5 bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="container-page py-4">
          <ul className="space-y-0.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded px-1 py-2.5 text-[0.95rem] text-body transition-colors hover:text-crimson"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-crimson">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-2 border-t border-rule pt-4 sm:grid-cols-2">
            <a
              href={`tel:${profile.phoneHref}`}
              className="btn btn-outline"
              onClick={() => setOpen(false)}
            >
              <Phone size={16} aria-hidden="true" />
              Call Now
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn-primary"
              onClick={() => setOpen(false)}
            >
              <Mail size={16} aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
