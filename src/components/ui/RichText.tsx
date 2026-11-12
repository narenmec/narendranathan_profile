import { Fragment, type ReactNode } from 'react'

type RichTextProps = {
  text: string
  className?: string
}

/**
 * Renders text with **double-asterisk** segments as emphasized copy.
 * Keeps the content data plain and separate from presentation.
 */
export function RichText({ text, className }: RichTextProps): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-semibold text-body">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </span>
  )
}
