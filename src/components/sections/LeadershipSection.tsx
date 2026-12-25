import {
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Landmark,
  Medal,
  Monitor,
  Presentation,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import {
  awards,
  leadership,
  resourcePersonTalks,
  skills,
} from '../../data/leadership'
import { SectionHeading } from '../ui/SectionHeading'

const leadershipIcons: Record<string, LucideIcon> = {
  institution: Landmark,
  curriculum: FileText,
  quality: ClipboardCheck,
  digital: Monitor,
  training: GraduationCap,
  event: CalendarDays,
}

const awardIcons: Record<string, LucideIcon> = {
  trophy: Trophy,
  star: Star,
  medal: Medal,
}

export function LeadershipGrid() {
  return (
    <div className="mt-[23px] grid gap-x-[34px] gap-y-[31px] md:grid-cols-2">
      {leadership.map((item) => {
        const Icon = leadershipIcons[item.icon] ?? Landmark

        return (
          <div key={item.title} className="icon-tile-hover flex gap-4">
            <span className="icon-tile mt-0.5">
              <Icon
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <div className="min-w-0">
              <h3 className="text-[1.23rem] font-semibold leading-[1.25] text-body">
                {item.title}
              </h3>
              <p className="body-text mt-2">{item.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function ResourcePersonSection() {
  return (
    <div className="mt-14">
      <SectionHeading title="Invited Academic Engagements" variant="secondary" as="h3" />

      <div className="mt-6 grid gap-[15px] md:grid-cols-3">
        {resourcePersonTalks.map((talk) => (
          <article key={talk.topic} className="surface-card px-5 py-5">
            <div className="flex items-start justify-between gap-4">
              <span className="icon-tile-solid">
                <Presentation size={19} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson">
                {talk.role}
              </p>
            </div>

            <h4 className="mt-3 text-[1.06rem] font-semibold leading-[1.35] text-body">
              {talk.topic}
            </h4>

            <p className="mt-2 text-[0.875rem] font-light leading-[1.5] text-muted">
              {talk.period}
              <span aria-hidden="true"> | </span>
              {talk.venue}
            </p>
            <p className="mt-1 text-[0.875rem] font-semibold leading-[1.5] text-body">
              {talk.event}
            </p>
            <p className="mt-2 text-[0.875rem] font-light leading-[1.55] text-muted">
              {talk.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export function AwardsSection() {
  return (
    <div className="mt-14">
      <SectionHeading title="Awards & Recognition" variant="secondary" as="h3" />

      <div className="mt-6 grid gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((award) => {
          const Icon = awardIcons[award.icon] ?? Trophy

          return (
            <article
              key={award.title}
              className="surface-card px-5 py-5"
            >
              <span className="icon-tile-solid">
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h4 className="mt-3 text-[1.06rem] font-semibold leading-[1.35] text-body">
                {award.title}
              </h4>
              <p className="mt-1.5 text-[0.875rem] font-light leading-[1.55] text-body">
                <strong className="font-semibold">{award.year}</strong>
                <span aria-hidden="true"> | </span>
                {award.detail}
              </p>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <div className="mt-14">
      <SectionHeading title="Professional Skills & Expertise" variant="secondary" as="h3" />

      <div className="mt-6 grid gap-x-16 gap-y-9 md:grid-cols-2">
        {skills.map((group) => (
          <div key={group.title}>
            <h4 className="accent-heading text-[1.06rem] font-semibold leading-[1.4] text-body">
              {group.title}
            </h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[0.9375rem] font-light leading-[1.6] text-body marker:text-body">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function LeadershipSection() {
  return (
    <section id="leadership" className="section section-blush">
      <div className="container-page">
        <SectionHeading title="Leadership Roles & Professional Excellence" />
        <LeadershipGrid />
        <ResourcePersonSection />
        <AwardsSection />
        <SkillsSection />
      </div>
    </section>
  )
}
