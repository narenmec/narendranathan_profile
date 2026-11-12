import {
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Landmark,
  Medal,
  Monitor,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { awards, leadership, skills } from '../../data/leadership'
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
          <div key={item.title} className="flex gap-4">
            <Icon
              className="mt-0.5 size-[1.9rem] shrink-0 text-crimson"
              strokeWidth={1.5}
              aria-hidden="true"
            />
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

export function AwardsSection() {
  return (
    <div className="mt-14">
      <SectionHeading title="Awards & Recognition" variant="secondary" />

      <div className="mt-6 grid gap-[15px] sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((award) => {
          const Icon = awardIcons[award.icon] ?? Trophy

          return (
            <article
              key={award.title}
              className="rounded-[6px] border border-blush-line px-5 py-5 transition-colors duration-200 hover:border-crimson/50"
            >
              <span className="grid size-9 place-items-center rounded-full bg-crimson text-white">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-[1.06rem] font-semibold leading-[1.35] text-body">
                {award.title}
              </h3>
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
      <SectionHeading title="Professional Skills & Expertise" variant="secondary" />

      <div className="mt-6 grid gap-x-16 gap-y-9 md:grid-cols-2">
        {skills.map((group) => (
          <div key={group.title}>
            <h3 className="text-[1.06rem] font-semibold leading-[1.4] text-body">
              {group.title}
            </h3>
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
    <section id="leadership" className="section bg-blush">
      <div className="container-page">
        <SectionHeading title="Leadership Roles & Professional Excellence" />
        <LeadershipGrid />
        <AwardsSection />
        <SkillsSection />
      </div>
    </section>
  )
}
