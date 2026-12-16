export type WebLanguage = 'html' | 'css' | 'javascript'

export interface WebCheck {
  name: string
  /** Return a short reason the check failed, or null when it passes. */
  fail: (code: string) => string | null
}

export interface WebCheckResult {
  name: string
  passed: boolean
  detail: string
}

export interface WebRunResult {
  passed: boolean
  message: string
  checks: WebCheckResult[]
}

/** Drop comments so a note in the starter cannot satisfy a check. */
export function stripSource(code: string, language: WebLanguage): string {
  if (language === 'html') return code.replace(/<!--[\s\S]*?-->/g, ' ')
  if (language === 'css') return code.replace(/\/\*[\s\S]*?\*\//g, ' ')
  return code.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*\/\/.*$/gm, ' ')
}

export function gradeWeb(
  code: string,
  checks: readonly WebCheck[],
  language: WebLanguage
): WebRunResult {
  const source = stripSource(code, language)
  const results = checks.map((check) => {
    const detail = check.fail(source)
    return {
      name: check.name,
      passed: detail == null,
      detail: detail ?? 'Passed.'
    }
  })
  const passedCount = results.filter((item) => item.passed).length
  const passed = results.length > 0 && passedCount === results.length
  return {
    passed,
    message: passed
      ? 'Passed — every check succeeded.'
      : `Not yet — ${passedCount} of ${results.length} checks passed.`,
    checks: results
  }
}

export function hasOpen(code: string, tag: string): boolean {
  return new RegExp(`<\\s*${tag}\\b`, 'i').test(code)
}

export function hasClose(code: string, tag: string): boolean {
  return new RegExp(`<\\s*/\\s*${tag}\\s*>`, 'i').test(code)
}

export function requirePair(code: string, tag: string): string | null {
  if (!hasOpen(code, tag)) return `Add an opening <${tag}> tag.`
  if (!hasClose(code, tag)) return `Close the <${tag}> tag.`
  return null
}

function eachMatch(code: string, re: RegExp): RegExpExecArray[] {
  const flags = re.flags.includes('g') ? re.flags : `${re.flags}g`
  const pattern = new RegExp(re.source, flags)
  const found: RegExpExecArray[] = []
  let match: RegExpExecArray | null = pattern.exec(code)
  while (match) {
    found.push(match)
    match = pattern.exec(code)
  }
  return found
}

export function elementBodies(code: string, tag: string): { attrs: string; body: string }[] {
  const re = new RegExp(`<\\s*${tag}\\b([^>]*)>([\\s\\S]*?)<\\s*/\\s*${tag}\\s*>`, 'gi')
  return eachMatch(code, re).map((match) => ({
    attrs: match[1] ?? '',
    body: match[2] ?? ''
  }))
}

export function elementTexts(code: string, tag: string): string[] {
  return elementBodies(code, tag).map((item) =>
    item.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  )
}

function attributeValue(chunk: string, name: string): string | null {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>]+))`, 'i')
  const match = chunk.match(re)
  if (!match) return null
  return (match[1] ?? match[2] ?? match[3] ?? '').trim()
}

export function hasAttrs(chunk: string, attrs: Record<string, string>): boolean {
  return Object.entries(attrs).every(([name, expected]) => {
    const actual = attributeValue(chunk, name)
    if (actual == null) return false
    if (name.toLowerCase() === 'class') {
      return actual.split(/\s+/).includes(expected)
    }
    if (name.toLowerCase() === 'height' || name.toLowerCase() === 'width') {
      const got = actual.toLowerCase()
      const want = expected.toLowerCase()
      return got === want || got === `${want}px`
    }
    if (name.toLowerCase() === 'type' || name.toLowerCase() === 'rel') {
      return actual.toLowerCase() === expected.toLowerCase()
    }
    return actual === expected
  })
}

export function tagHas(code: string, tag: string, attrs: Record<string, string>): boolean {
  const re = new RegExp(`<\\s*${tag}\\b([^>]*)>`, 'gi')
  return eachMatch(code, re).some((match) => hasAttrs(match[1] ?? '', attrs))
}

export function requireText(code: string, tag: string, text: string): string | null {
  const pair = requirePair(code, tag)
  if (pair) return pair
  if (!elementTexts(code, tag).includes(text)) return `The <${tag}> text should be ${text}.`
  return null
}

export function ruleBody(code: string, selector: string): string | null {
  for (const match of eachMatch(code, /([^{}]+)\{([^}]*)\}/g)) {
    const selectors = (match[1] ?? '').split(',').map((item: string) => item.trim().toLowerCase())
    if (selectors.includes(selector.toLowerCase())) return match[2] ?? ''
  }
  return null
}

export function requireDecl(
  code: string,
  selector: string,
  property: string,
  value: RegExp,
  valueLabel: string
): string | null {
  const body = ruleBody(code, selector)
  if (body == null) return `Add a ${selector} rule.`
  const found = body.match(new RegExp(`(?:^|[^A-Za-z-])${property}\\s*:\\s*([^;}]+)`, 'i'))
  if (!found || !value.test((found[1] ?? '').trim())) {
    return `Inside ${selector}, set ${property} to ${valueLabel}.`
  }
  return null
}

export function hasCall(code: string, name: string, arg?: string): boolean {
  if (arg === undefined) return new RegExp(`\\b${name}\\s*\\(`).test(code)
  const quoted = arg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${name}\\s*\\(\\s*["']${quoted}["']\\s*\\)`).test(code)
}

export function hasFunction(code: string, name: string): boolean {
  return new RegExp(`\\bfunction\\s+${name}\\s*\\(`).test(code)
}

export function assignsInnerHtml(code: string, text: string): boolean {
  const quoted = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`innerHTML\\s*=\\s*["']${quoted}["']`).test(code)
}

export function alerts(code: string, text: string): boolean {
  const quoted = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\balert\\s*\\(\\s*["']${quoted}["']\\s*\\)`).test(code)
}

export function writesDocument(code: string, text: string): boolean {
  const quoted = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\bdocument\\s*\\.\\s*write\\s*\\(\\s*["']${quoted}["']\\s*\\)`).test(code)
}

/** `.value == ""` or `.value === ''`. */
export function comparesToEmpty(code: string): boolean {
  return /\.value\s*===?\s*(["'])\1/.test(code)
}
