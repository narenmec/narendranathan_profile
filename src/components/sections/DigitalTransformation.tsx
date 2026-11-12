import { workflow } from '../../data/workflow'
import { SectionHeading } from '../ui/SectionHeading'
import { RichText } from '../ui/RichText'

const widths = [12.5, 25, 37.5, 50]
const heights = [87, 111, 111, 135]

export function DigitalTransformation() {
  return (
    <section id="digital" className="section bg-white">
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

        <div className="mt-7 border-t border-rule">
          {workflow.map((stage, index) => (
            <div
              key={stage.number}
              className="stage-row flex items-center gap-6 border-b border-rule"
            >
              <div
                className="stage-block flex shrink-0 items-center justify-center rounded-[6px] border border-blush-line bg-blush transition-colors duration-200 hover:border-crimson/40"
                style={{ width: `${widths[index]}%`, minHeight: heights[index] }}
              >
                <span className="text-[1.23rem] font-semibold text-body">
                  {stage.number}
                </span>
              </div>

              <div className="min-w-0 flex-1 py-3">
                <h4 className="text-[1.23rem] font-semibold leading-[1.3] text-body">
                  {stage.title}
                </h4>
                <p className="body-text mt-1">
                  <RichText text={stage.description} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
