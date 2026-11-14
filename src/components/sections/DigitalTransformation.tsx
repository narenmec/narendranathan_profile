import {
  ArrowRight,
  CalendarClock,
  ClipboardList,
  GraduationCap,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { workflow } from '../../data/workflow'
import { SectionHeading } from '../ui/SectionHeading'
import { RichText } from '../ui/RichText'

const stageIcons: Record<number, LucideIcon> = {
  1: ClipboardList,
  2: CalendarClock,
  3: ShieldCheck,
  4: GraduationCap,
}

const stepLabel = (step: number) => String(step).padStart(2, '0')

export function DigitalTransformation() {
  return (
    <section id="digital" className="section section-white">
      <div className="container-page">
        <SectionHeading title="Digital Transformation" />

        <h3 className="mt-1.5 text-[1.23rem] font-semibold leading-[1.35] text-body">
          Integrated Examination Automation Ecosystem
        </h3>

        <p className="body-text mt-4 max-w-[1000px]">
          Designed and implemented a{' '}
          <strong className="font-semibold text-body">
            connected digital ecosystem
          </strong>{' '}
          that streamlines the entire examination lifecycle from student requests
          to final result publication.
        </p>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {workflow.map((stage) => {
            const Icon = stageIcons[stage.number] ?? ClipboardList

            return (
              <li key={stage.number} className="flow-item relative min-w-0">
                <article className="surface-card flow-card flex h-full flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="icon-tile-solid">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="flow-index" aria-hidden="true">
                      {stepLabel(stage.number)}
                    </span>
                  </div>

                  <h4 className="mt-4 text-[1.06rem] font-semibold leading-[1.3] tracking-[-0.01em] text-body">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-[0.875rem] font-light leading-[1.6] text-body">
                    <RichText text={stage.description} />
                  </p>
                </article>

                <span className="flow-arrow" aria-hidden="true">
                  <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
