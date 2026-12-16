import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactElement } from 'react'
import { CodeEditor } from '../components/CodeEditor'
import { PromptMarkdown } from '../components/PromptMarkdown'
import { byNumberedTitle } from '../../../shared/order'
import { WEB_CHAPTERS, type WebExercise } from '../../../shared/web/chapters'
import { gradeWeb, type WebRunResult } from '../../../shared/web/match'

type ProgressStatus = 'unseen' | 'attempted' | 'passed'
type StatusFilter = 'all' | ProgressStatus

const STORAGE_KEY = 'portable-leetcode.web'

interface SavedPractice {
  status: Record<string, ProgressStatus>
  code: Record<string, string>
}

const STATUS_LABEL: Record<ProgressStatus, string> = {
  unseen: 'Not attempted',
  attempted: 'Attempted',
  passed: 'Passed'
}

const STATUS_ICON: Record<ProgressStatus, string> = {
  unseen: '○',
  attempted: '◐',
  passed: '✓'
}

const EDITOR_LABEL: Record<WebExercise['language'], string> = {
  html: 'Your HTML',
  css: 'Your CSS',
  javascript: 'Your JavaScript'
}

function loadSaved(): SavedPractice {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { status: {}, code: {} }
    const parsed = JSON.parse(raw) as Partial<SavedPractice>
    return {
      status: parsed.status ?? {},
      code: parsed.code ?? {}
    }
  } catch {
    return { status: {}, code: {} }
  }
}

function saveSaved(saved: SavedPractice): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
}

const SAMPLE_GIF =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

function escapeText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Markup for a shadow-root preview. An iframe is blocked by the app's
 * content security policy, and innerHTML does not run scripts.
 */
function previewMarkup(exercise: WebExercise, code: string): string {
  if (exercise.language === 'javascript') return ''
  if (exercise.language === 'css') {
    const safe = code.replace(/<\/style/gi, '<\\/style')
    return `<style>img{display:block;background:#d4cdc0}</style><style>${safe}</style>
<h1>Heading</h1>
<p class="infoBox">infoBox</p>
<p id="menu">menu</p>
<img alt="image" src="${SAMPLE_GIF}">`
  }

  const isDocument = /<!doctype\s+html|<html[\s>]|<body[\s>]/i.test(code)
  const parsed = new DOMParser().parseFromString(
    isDocument ? code : `<!DOCTYPE html><html><body>${code}</body></html>`,
    'text/html'
  )
  parsed.querySelectorAll('script').forEach((node) => node.remove())
  parsed.querySelectorAll('*').forEach((node) => {
    for (let index = node.attributes.length - 1; index >= 0; index -= 1) {
      const attr = node.attributes.item(index)
      if (attr && attr.name.toLowerCase().startsWith('on')) node.removeAttribute(attr.name)
    }
  })
  const title = parsed.querySelector('title')?.textContent?.trim() ?? ''
  const body = parsed.body.innerHTML.trim()
  const parts: string[] = []
  if (title) {
    parts.push(
      `<p style="margin:0 0 0.6rem;font:600 0.85rem sans-serif;opacity:0.75">Browser tab: ${escapeText(title)}</p>`
    )
  }
  if (body) parts.push(body)
  else {
    parts.push(
      `<p style="margin:0;opacity:0.7">${title ? 'Nothing in the body yet.' : 'Nothing to show yet.'}</p>`
    )
  }
  return parts.join('')
}

export function WebPractice(): ReactElement {
  const chapters = WEB_CHAPTERS
  const [saved, setSaved] = useState<SavedPractice>(loadSaved)
  const [selectedId, setSelectedId] = useState(
    () => byNumberedTitle(chapters[0]?.exercises ?? [])[0]?.id ?? ''
  )
  const [code, setCode] = useState(() => {
    const first = byNumberedTitle(chapters[0]?.exercises ?? [])[0]
    if (!first) return ''
    return loadSaved().code[first.id] ?? first.starterCode
  })
  const [result, setResult] = useState<WebRunResult | null>(null)
  const [filter, setFilter] = useState<StatusFilter>('all')

  const chapter =
    chapters.find((item) => item.exercises.some((exerciseItem) => exerciseItem.id === selectedId)) ??
    chapters[0]
  const ordered = byNumberedTitle(chapter?.exercises ?? [])
  const exercise = ordered.find((item) => item.id === selectedId) ?? ordered[0]
  const savedRef = useRef(saved)
  savedRef.current = saved

  useEffect(() => {
    if (!exercise) return
    setCode(savedRef.current.code[exercise.id] ?? exercise.starterCode)
    setResult(null)
  }, [exercise])

  const visible = useMemo(() => {
    const exercises = byNumberedTitle(chapter?.exercises ?? [])
    if (filter === 'all') return exercises
    return exercises.filter((item) => (saved.status[item.id] ?? 'unseen') === filter)
  }, [chapter, filter, saved.status])

  function openChapter(chapterId: string): void {
    const nextChapter = chapters.find((item) => item.id === chapterId)
    if (!nextChapter) return
    if (nextChapter.exercises.some((item) => item.id === selectedId)) return
    const next = byNumberedTitle(nextChapter.exercises)[0]
    if (next) setSelectedId(next.id)
  }

  function writeCode(next: string): void {
    if (!exercise) return
    setCode(next)
    setSaved((prev) => {
      const updated = {
        ...prev,
        code: { ...prev.code, [exercise.id]: next }
      }
      saveSaved(updated)
      return updated
    })
  }

  function onRun(): void {
    if (!exercise) return
    const next = gradeWeb(code, exercise.checks, exercise.language)
    setResult(next)
    setSaved((prev) => {
      const already = prev.status[exercise.id]
      const status: ProgressStatus = next.passed || already === 'passed' ? 'passed' : 'attempted'
      const updated = {
        ...prev,
        status: { ...prev.status, [exercise.id]: status }
      }
      saveSaved(updated)
      return updated
    })
  }

  function onResetStarter(): void {
    if (!exercise) return
    writeCode(exercise.starterCode)
    setResult(null)
  }

  if (!exercise) return <p>No exercises.</p>

  const status = saved.status[exercise.id] ?? 'unseen'

  return (
    <section className="shell">
      <header className="shell-header">
        <p className="lede">
          HTML, CSS and JavaScript from OCR appendix 5d. Each chapter practises one kind of
          construct. The last chapter is the writing tasks from the 1.3.4 slides. Checks mark the
          tag, the attribute, the selector, or the output.
        </p>
      </header>

      <div className="python-grid">
        <article className="panel">
          <h2>Chapters</h2>
          <ul className="chapter-list">
            {chapters.map((item) => {
              const open = item.id === chapter?.id
              const passed = item.exercises.filter(
                (exerciseItem) => saved.status[exerciseItem.id] === 'passed'
              ).length
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={open ? 'chapter-item active' : 'chapter-item'}
                    aria-current={open ? 'true' : undefined}
                    onClick={() => openChapter(item.id)}
                  >
                    <span className="chapter-item-row">
                      <span className="q-title">{item.title}</span>
                      <span className="chapter-count">
                        {passed}/{item.exercises.length}
                      </span>
                    </span>
                  </button>
                  {open && <p className="chapter-summary">{item.summary}</p>}
                </li>
              )
            })}
          </ul>
        </article>

        <article className="panel question-list-panel">
          <h2>Exercises</h2>
          <div className="status-filter" role="group" aria-label="Filter by status">
            {(
              [
                ['all', 'All'],
                ['unseen', 'Not attempted'],
                ['attempted', 'Attempted'],
                ['passed', 'Passed']
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={filter === value ? 'filter-chip active' : 'filter-chip'}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="question-list">
            {visible.length === 0 && <li className="muted">No exercises in this filter.</li>}
            {visible.map((exerciseItem) => {
              const itemStatus = saved.status[exerciseItem.id] ?? 'unseen'
              return (
                <li key={exerciseItem.id}>
                  <button
                    type="button"
                    className={
                      exerciseItem.id === exercise.id ? 'question-item active' : 'question-item'
                    }
                    onClick={() => setSelectedId(exerciseItem.id)}
                  >
                    <span className="q-title-row">
                      <span className="q-title">{exerciseItem.title}</span>
                      <ProgressBadge status={itemStatus} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </article>

        <article className="panel">
          <div className="runner-toolbar">
            <div>
              <p className="eyebrow">{chapter?.title}</p>
              <h2>{exercise.title}</h2>
            </div>
            <ProgressBadge status={status} />
          </div>
          <PromptMarkdown text={exercise.prompt} />
          <PagePreview exercise={exercise} code={code} />
          <label className="field-label" htmlFor="web-code">
            {EDITOR_LABEL[exercise.language]}
          </label>
          <CodeEditor
            id="web-code"
            className="code-input"
            language={exercise.language}
            rows={12}
            value={code}
            onChange={writeCode}
          />
          <div className="btn-row">
            <button type="button" className="btn" onClick={onRun}>
              Run checks
            </button>
            <button type="button" className="btn btn-secondary" onClick={onResetStarter}>
              Reset starter
            </button>
          </div>

          {result && (
            <div className="run-outcome">
              <p className={result.passed ? 'pass-banner' : 'fail-banner'} role="status">
                {result.message}
              </p>
              {result.checks.length > 0 && (
                <ul className="check-list">
                  {result.checks.map((item) => (
                    <li key={item.name} className={item.passed ? 'check-pass' : 'check-fail'}>
                      {item.passed ? '✓' : '✗'} {item.name}
                      {item.passed ? '' : ` — ${item.detail}`}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </article>
      </div>
    </section>
  )
}

function PagePreview({ exercise, code }: { exercise: WebExercise; code: string }): ReactElement | null {
  const hostRef = useRef<HTMLDivElement>(null)
  const markup = useMemo(() => previewMarkup(exercise, code), [exercise, code])

  useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
    shadow.innerHTML = markup
    const onClick = (event: Event): void => {
      const target = event.target
      if (target instanceof Element && target.closest('a')) event.preventDefault()
    }
    shadow.addEventListener('click', onClick)
    return () => shadow.removeEventListener('click', onClick)
  }, [markup])

  if (exercise.language === 'javascript') return null

  return (
    <>
      <h3 className="result-heading">Preview</h3>
      <div ref={hostRef} className="web-preview" />
    </>
  )
}

function ProgressBadge({ status }: { status: ProgressStatus }): ReactElement {
  return (
    <span className={`progress-badge progress-${status}`} title={STATUS_LABEL[status]}>
      <span className="progress-icon" aria-hidden="true">
        {STATUS_ICON[status]}
      </span>
      <span className="progress-text">{STATUS_LABEL[status]}</span>
    </span>
  )
}
