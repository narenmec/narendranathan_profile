import {
  ArrowUpRight,
  BarChart3,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  School,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { projects } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'

const icons: Record<string, LucideIcon> = {
  verification: ShieldCheck,
  examServices: ClipboardList,
  obe: BarChart3,
  timetable: CalendarDays,
  admission: GraduationCap,
  scheduler: CalendarClock,
  vault: LockKeyhole,
  coe: LayoutDashboard,
  hr: Users,
  playschool: School,
}

export function ProjectPortfolio() {
  return (
    <section id="projects" className="section bg-white">
      <div className="container-page">
        <SectionHeading title="Innovative Web Applications & Projects" />

        <p className="body-text mt-4 max-w-[1035px]">
          Dr. Narendranathan has developed a suite of web applications, leveraging
          modern AI tools and full-stack development expertise to streamline
          academic and administrative workflows and enhance institutional
          efficiency.
        </p>

        <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {projects.map((project) => {
            const Icon = icons[project.icon] ?? ShieldCheck

            return (
              <article key={project.title} className="group flex min-w-0 gap-4">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[5px] bg-blush text-crimson transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <h3 className="text-[1.23rem] font-semibold leading-[1.3] tracking-[-0.012em] text-body">
                    {project.title}
                  </h3>
                  <p className="body-text mt-2">{project.description}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mt-3 inline-flex items-center gap-1 text-[0.9375rem]"
                    aria-label={`${project.linkLabel}: ${project.title} (opens in a new tab)`}
                  >
                    {project.linkLabel}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
