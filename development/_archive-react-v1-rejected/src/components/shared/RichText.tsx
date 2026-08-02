import type { ElementType, ReactNode } from 'react'

/**
 * Renders a locked-content string that may contain the tiny inline markup used
 * in src/data/content.ts: **bold** -> <strong>, _italic_ -> <em>. This keeps
 * the data file plain strings (easy to diff against the source docs) while
 * preserving the source HTML's inline emphasis (e.g. "**Leica Spectra Stainer**",
 * "_5280_ Magazine"). No other markup is supported by design — this is not a
 * markdown renderer, just a literal-text emphasis splitter.
 */
const TOKEN_RE = /(\*\*[^*]+\*\*|_[^_]+_)/g

function renderSegments(text: string): ReactNode[] {
  return text.split(TOKEN_RE).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('_') && part.endsWith('_')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

interface RichTextProps {
  text: string
  as?: ElementType
  className?: string
}

export function RichText({ text, as: Tag = 'p', className }: RichTextProps) {
  return <Tag className={className}>{renderSegments(text)}</Tag>
}
