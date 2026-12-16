import { useMemo, useState, type ReactElement } from 'react'
import { PromptMarkdown } from '../components/PromptMarkdown'
import { parseCheatsheet, type CheatSection } from '../../../shared/cheatsheet/parse'
import sheet from '../../../shared/cheatsheet/exam-cheatsheet.md?raw'

const SECTIONS = parseCheatsheet(sheet)

function matches(section: CheatSection, query: string): CheatSection | null {
  if (!query) return section
  const needle = query.toLowerCase()
  const entries = section.entries.filter(
    (entry) =>
      entry.question.toLowerCase().includes(needle) || entry.answer.toLowerCase().includes(needle)
  )
  if (entries.length === 0) return null
  return { ...section, entries }
}

export function CheatSheet(): ReactElement {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(SECTIONS[0]?.id ?? '')

  const visible = useMemo(
    () => SECTIONS.map((section) => matches(section, query.trim())).filter((section) => section != null),
    [query]
  )
  const selected = visible.find((section) => section.id === selectedId) ?? visible[0]
  const entryCount = SECTIONS.reduce((sum, section) => sum + section.entries.length, 0)

  return (
    <section className="shell">
      <header className="shell-header">
        <p className="lede">
          Short answers for the OCR papers, in syllabus order. Open a question for the points a
          mark scheme accepts. {entryCount} questions.
        </p>
      </header>
      <label className="field-label" htmlFor="cheat-search">
        Search
      </label>
      <input
        id="cheat-search"
        className="cheat-search"
        type="search"
        value={query}
        placeholder="A term, such as PageRank or stop word"
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="cheatsheet-grid">
        <article className="panel">
          <h2>Sections</h2>
          <ul className="chapter-list cheat-sections">
            {visible.length === 0 && <li className="muted">No questions match.</li>}
            {visible.map((section, index) => {
              const showPaper = index === 0 || visible[index - 1]?.paper !== section.paper
              const open = section.id === selected?.id
              return (
                <li key={section.id}>
                  {showPaper && <p className="cheat-paper">{section.paper}</p>}
                  <button
                    type="button"
                    className={open ? 'chapter-item active' : 'chapter-item'}
                    aria-current={open ? 'true' : undefined}
                    onClick={() => setSelectedId(section.id)}
                  >
                    <span className="chapter-item-row">
                      <span className="q-title">{section.title}</span>
                      <span className="chapter-count">{section.entries.length}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </article>
        <article className="panel">
          {selected ? (
            <>
              <p className="eyebrow">{selected.group}</p>
              <h2>{selected.title}</h2>
              <div className="cheat-entries">
                {selected.entries.map((entry) => (
                  <details key={entry.id} className="cheat-entry">
                    <summary>{entry.question}</summary>
                    <PromptMarkdown text={entry.answer} />
                  </details>
                ))}
              </div>
            </>
          ) : (
            <p className="muted">No questions match.</p>
          )}
        </article>
      </div>
    </section>
  )
}
