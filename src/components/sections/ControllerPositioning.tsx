import { positioning } from '../../data/projects'
import { SectionHeading } from '../ui/SectionHeading'
import { RichText } from '../ui/RichText'

export function ControllerPositioning() {
  return (
    <section id="why" className="section bg-paper">
      <div className="container-page">
        <SectionHeading
          title="Why I Am Well-Suited to Serve as Controller of Examinations"
          variant="secondary"
        />

        <div className="mt-6 grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {positioning.map((item, index) => (
            <article
              key={item.title}
              className={`rounded-[6px] border border-blush-line bg-blush px-5 py-5 transition-colors duration-200 hover:border-crimson/40 ${
                index >= 4 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-[1.23rem] font-semibold leading-[1.3] text-body">
                {item.title}
              </h3>
              <p className="body-text mt-1.5">
                <RichText text={item.description} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
