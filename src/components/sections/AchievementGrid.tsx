import {
  CheckCheck,
  FileCheck2,
  Network,
  Presentation,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { achievements } from '../../data/research'
import { SectionHeading } from '../ui/SectionHeading'
import { RichText } from '../ui/RichText'

const icons: Record<string, LucideIcon> = {
  check: CheckCheck,
  presentation: Presentation,
  network: Network,
  document: FileCheck2,
  users: Users,
  audit: ShieldCheck,
}

export function AchievementGrid() {
  return (
    <section id="achievements" className="section bg-white !pt-14">
      <div className="container-page">
        <SectionHeading title="Key Achievements" />

        <div className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => {
            const Icon = icons[item.icon] ?? CheckCheck

            return (
              <div key={item.title} className="flex gap-4">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-[5px] bg-blush text-body">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.23rem] font-semibold leading-[1.3] tracking-[-0.012em] text-body">
                    {item.title}
                  </h3>
                  <p className="body-text mt-1.5">
                    <RichText text={item.description} />
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
