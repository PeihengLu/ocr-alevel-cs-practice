import type { ReactElement } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'

/**
 * Show dunder names such as __init__ as code. Markdown would otherwise
 * treat the surrounding underscores as bold.
 */
function protectDunders(markdown: string): string {
  const parts = markdown.split(/(```[\s\S]*?```|`[^`\n]+`)/g)
  return parts
    .map((part) =>
      part.startsWith('`')
        ? part
        : part.replace(/(?<![\w`])(__[A-Za-z_][\w]*__)(?![\w`])/g, '`$1`')
    )
    .join('')
}

export function PromptMarkdown({ text }: { text: string }): ReactElement {
  return (
    <div className="prompt">
      <ReactMarkdown remarkPlugins={[remarkBreaks]}>{protectDunders(text)}</ReactMarkdown>
    </div>
  )
}
