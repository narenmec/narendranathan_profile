import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'

export function ProfessionalSummary() {
  const { summary } = profile

  return (
    <section id="summary" className="section section-paper">
      <div className="container-page">
        <SectionHeading title={summary.title} />

        <div className="mt-6 max-w-[1035px] space-y-4">
          <p className="body-text">{summary.lead}</p>
          <p className="body-text">{summary.expertiseIntro}</p>
          <ul className="list-disc space-y-2 pl-5 text-[0.9375rem] font-light leading-[1.6] text-body marker:text-body">
            {summary.expertise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="body-text">{summary.closing}</p>
        </div>
      </div>
    </section>
  )
}
