export interface CheatEntry {
  id: string
  question: string
  /** Markdown body, without the Obsidian callout marker. */
  answer: string
}

export interface CheatSection {
  id: string
  paper: string
  group: string
  title: string
  entries: CheatEntry[]
}

function plainLink(target: string): string {
  const bar = target.lastIndexOf('|')
  return (bar >= 0 ? target.slice(bar + 1) : target).trim()
}

function tidy(text: string): string {
  return text.replace(/\[\[([^[\]]+)\]\]/g, (_, inner: string) => plainLink(inner)).trim()
}

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * The note is a stack of collapsed `[!faq]` callouts under syllabus headings.
 */
export function parseCheatsheet(markdown: string): CheatSection[] {
  const sections: CheatSection[] = []
  let paper = ''
  let group = ''
  let title = ''
  let entries: CheatEntry[] = []
  let question = ''
  let body: string[] = []
  let inCallout = false

  function finishCallout(): void {
    if (!question) return
    entries.push({
      id: `${slug(title || group)}-${entries.length + 1}`,
      question: tidy(question),
      answer: tidy(body.join('\n'))
    })
    question = ''
    body = []
    inCallout = false
  }

  function finishSection(): void {
    finishCallout()
    if (!title || entries.length === 0) {
      entries = []
      return
    }
    sections.push({
      id: slug(`${paper}-${title}`),
      paper,
      group,
      title,
      entries
    })
    entries = []
  }

  for (const line of markdown.split('\n')) {
    if (line.startsWith('## ')) {
      finishSection()
      paper = tidy(line.slice(3))
      group = ''
      title = ''
      continue
    }
    if (line.startsWith('### ')) {
      finishSection()
      group = tidy(line.slice(4))
      title = group
      continue
    }
    if (line.startsWith('#### ')) {
      finishSection()
      title = tidy(line.slice(5))
      continue
    }

    const opened = line.match(/^>\s*\[!faq\]-\s*(.*)$/)
    if (opened) {
      finishCallout()
      question = opened[1] ?? ''
      inCallout = true
      continue
    }
    if (inCallout && line.startsWith('>')) {
      body.push(line.replace(/^>\s?/, ''))
      continue
    }
    if (inCallout && line.trim() === '') {
      finishCallout()
    }
  }
  finishSection()
  return sections
}
