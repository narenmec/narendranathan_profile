type SectionHeadingProps = {
  title: string
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  variant?: 'primary' | 'secondary'
  light?: boolean
  className?: string
  id?: string
  description?: string
}

export function SectionHeading({
  title,
  as: Tag = 'h2',
  variant = 'primary',
  light = false,
  className = '',
  id,
  description,
}: SectionHeadingProps) {
  const titleClass =
    variant === 'primary'
      ? light
        ? 'section-title-light'
        : 'section-title'
      : light
        ? 'subsection-title !text-white'
        : 'subsection-title'

  return (
    <div className={className}>
      <Tag id={id} className={titleClass}>
        {title}
      </Tag>
      {description ? (
        <p
          className={`body-text mt-4 max-w-[1000px] ${
            light ? '!text-white/70' : ''
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
