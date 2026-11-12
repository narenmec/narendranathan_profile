import { grants, publications, researchStats } from '../../data/research'
import { SectionHeading } from '../ui/SectionHeading'

export function ResearchStatistics() {
  return (
    <div className="mt-[95px] grid grid-cols-2 gap-y-9 lg:grid-cols-4">
      {researchStats.map((stat) => (
        <div key={stat.label} className="px-2 pt-[7px] text-center">
          <p className="text-[3.086rem] font-semibold leading-none tracking-[-0.03em] text-body">
            {stat.value}
          </p>
          <p className="mt-[19px] text-[1.23rem] font-semibold leading-[1.25] text-body">
            {stat.label}
          </p>
          <p className="mx-auto mt-[9px] text-[0.9375rem] font-light leading-[1.6] text-muted">
            {stat.description}
          </p>
        </div>
      ))}
    </div>
  )
}

export function GrantsSection() {
  return (
    <div className="mt-[22px]">
      <SectionHeading title="Research Grants & Funding" variant="secondary" />

      <div className="mt-[23px] grid gap-[15px] lg:grid-cols-2">
        {grants.map((grant) => (
          <article
            key={grant.title}
            className="rounded-r-[6px] border border-l-[8px] border-blush-line border-l-crimson bg-paper px-[17px] py-[17px] transition-colors duration-200 hover:border-crimson/50 hover:border-l-crimson"
          >
            <h3 className="text-[1.23rem] font-semibold leading-[1.3] text-body">
              {grant.title}
            </h3>
            <p className="body-text mt-1.5">
              <span className="rounded-[2px] bg-blush px-[0.75px] text-body">{grant.amount}</span>{' '}
              {grant.rest}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export function PublicationsSection() {
  return (
    <div className="mt-[22px]">
      <SectionHeading title="Recent Key Publications" variant="secondary" />

      <div className="mt-[38px] grid gap-x-16 gap-y-8 pb-1.5 lg:grid-cols-2">
        {publications.map((group) => (
          <div key={group.category}>
            <h3 className="text-[1.23rem] font-semibold leading-[1.25] text-body">
              {group.category}
            </h3>
            <ul className="mt-[14px] list-disc space-y-[5px] pl-5 text-[0.9375rem] font-light leading-[1.6] text-body marker:text-body">
              {group.papers.map((paper) => (
                <li key={paper}>{paper}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ResearchSection() {
  return (
    <section id="research" className="section bg-paper">
      <div className="container-page">
        <SectionHeading title="Research Impact & Publications" />
        <ResearchStatistics />
        <GrantsSection />
        <PublicationsSection />
      </div>
    </section>
  )
}
