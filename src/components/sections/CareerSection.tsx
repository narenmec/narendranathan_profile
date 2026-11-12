import { timeline, education } from '../../data/career'
import { SectionHeading } from '../ui/SectionHeading'

type TimelineEntry = (typeof timeline)[number]

function TimelineText({
  item,
  rightAlign = false,
}: {
  item: TimelineEntry
  rightAlign?: boolean
}) {
  return (
    <div className={rightAlign ? 'text-left md:text-right' : 'text-left'}>
      <h3 className="text-[1.23rem] font-semibold leading-[1.25] tracking-[-0.012em] text-body">
        {item.role}
      </h3>
      <p className="mt-2 text-[0.9375rem] font-semibold leading-[1.6] text-body">
        {item.period}
      </p>
      <p className="mt-2 text-[0.9375rem] font-light leading-[1.6] text-body">
        {item.organization}
      </p>
      <p className="mt-2 text-[0.9375rem] font-light leading-[1.6] text-body">
        {item.description}
      </p>
    </div>
  )
}

function DesktopItem({
  item,
  align,
}: {
  item: TimelineEntry
  align: 'left' | 'right'
}) {
  return (
    <li className="relative min-w-0">
      <span
        className={`timeline-badge absolute -top-[3px] ${
          align === 'left' ? '-right-[56.5px]' : '-left-[56.5px]'
        } !text-[1.15rem]`}
      >
        {item.number}
      </span>
      <span
        className={`absolute top-[15px] hidden h-px w-14 bg-blush-line md:block ${
          align === 'left' ? '-right-[56px]' : '-left-[56px]'
        }`}
        aria-hidden="true"
      />
      <TimelineText item={item} rightAlign={align === 'left'} />
    </li>
  )
}

function MobileItem({ item }: { item: TimelineEntry }) {
  return (
    <li className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-x-5">
      <div className="flex justify-center">
        <span className="timeline-badge !text-[1.15rem]">{item.number}</span>
      </div>
      <TimelineText item={item} />
    </li>
  )
}

export function CareerTimeline() {
  const leftItems = timeline.filter((_, index) => index % 2 === 0)
  const rightItems = timeline.filter((_, index) => index % 2 === 1)

  return (
    <>
      <div className="relative mx-auto mt-3 max-w-[1035px] max-md:hidden">
        <div
          className="absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 bg-blush-line/80"
          aria-hidden="true"
        />
        <div className="grid grid-cols-2 gap-x-[149px]">
          <ol className="space-y-9">
            {leftItems.map((item) => (
              <DesktopItem key={item.number} item={item} align="left" />
            ))}
          </ol>
          <ol className="space-y-[100px] pt-[90px]">
            {rightItems.map((item) => (
              <DesktopItem key={item.number} item={item} align="right" />
            ))}
          </ol>
        </div>
      </div>

      <div className="relative mt-8 md:hidden">
        <div
          className="absolute bottom-3 left-[18px] top-3 w-px bg-blush-line/80"
          aria-hidden="true"
        />
        <ol className="space-y-9">
          {timeline.map((item) => (
            <MobileItem key={item.number} item={item} />
          ))}
        </ol>
      </div>
    </>
  )
}

export function EducationCards() {
  return (
    <div className="mt-10">
      <SectionHeading title="Educational Credentials" variant="secondary" />

      <div className="mt-5 grid gap-[15px] sm:grid-cols-2">
        {education.map((item) => (
          <article
            key={item.degree}
            className="rounded-[6px] border border-blush-line bg-blush px-4 py-[18px] transition-colors duration-200 hover:border-crimson/40"
          >
            <h3 className="text-[1.23rem] font-semibold leading-[1.3] text-body">
              {item.degree}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] font-semibold leading-[1.6] text-body">
              {item.university}
            </p>
            <p className="mt-1.5 text-[0.9375rem] font-light leading-[1.55] text-body">
              {item.detail}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export function CareerSection() {
  return (
    <section id="journey" className="section bg-white">
      <div className="container-page">
        <SectionHeading title="Professional Journey & Academic Excellence" />
        <CareerTimeline />
        <EducationCards />
      </div>
    </section>
  )
}
