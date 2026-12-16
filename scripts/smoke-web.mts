/**
 * Every web exercise solution passes, and no starter is already solved.
 *   node --experimental-strip-types scripts/smoke-web.mts
 */
import assert from 'node:assert/strict'
import { WEB_CHAPTERS } from '../src/shared/web/chapters.ts'
import { gradeWeb, requireDecl } from '../src/shared/web/match.ts'
import { WEB_SOLUTIONS } from '../src/shared/web/solutions.ts'

const exercises = WEB_CHAPTERS.flatMap((chapter) => chapter.exercises)
assert.equal(exercises.length, 21)

for (const exercise of exercises) {
  const solution = WEB_SOLUTIONS[exercise.id]
  assert.ok(solution, `missing solution for ${exercise.id}`)
  const passed = gradeWeb(solution, exercise.checks, exercise.language)
  assert.equal(
    passed.passed,
    true,
    `${exercise.id} solution failed: ${passed.checks
      .filter((item) => !item.passed)
      .map((item) => item.detail)
      .join('; ')}`
  )
  const starter = gradeWeb(exercise.starterCode, exercise.checks, exercise.language)
  assert.equal(starter.passed, false, `${exercise.id} starter is already solved`)
}

const colour = gradeWeb(
  'h1 { colour: navy; font-family: Arial; font-size: 24px; }',
  [
    {
      name: 'color',
      fail: (code) => requireDecl(code, 'h1', 'color', /^(navy|#000080)$/i, 'navy')
    }
  ],
  'css'
)
assert.equal(colour.passed, false, 'colour should not satisfy color')

const slideList = exercises.find((item) => item.id === 'web-slide-html')
assert.ok(slideList)
const unquoted = gradeWeb(
  '<ul><li>CPU</li><li>RAM</li></ul><a href=notes.html>More notes</a>',
  slideList.checks,
  'html'
)
assert.equal(unquoted.passed, true, 'href without quotes should still pass the slide list task')

console.log(`web: ${exercises.length} exercises passed`)
