import {
  CSS_EXERCISES,
  HTML_EXERCISES,
  JAVASCRIPT_EXERCISES,
  SLIDE_EXERCISES,
  type WebExercise
} from './exercises.ts'

export type { WebExercise }

export interface WebChapter {
  id: string
  title: string
  summary: string
  exercises: WebExercise[]
}

/** Appendix 5d, in the order a paper expects the constructs, then the slide tasks. */
export const WEB_CHAPTERS: WebChapter[] = [
  {
    id: 'web-html',
    title: 'HTML',
    summary:
      'Tags for the page shell, text, a link, an image, lists, a form, class and id, and the stylesheet and script.',
    exercises: HTML_EXERCISES
  },
  {
    id: 'web-css',
    title: 'CSS',
    summary:
      'An element rule, a class rule and an id rule, using the properties appendix 5d expects you to know.',
    exercises: CSS_EXERCISES
  },
  {
    id: 'web-javascript',
    title: 'JavaScript',
    summary:
      'The three outputs — innerHTML, document.write and alert — then a function that chooses with if.',
    exercises: JAVASCRIPT_EXERCISES
  },
  {
    id: 'web-slides',
    title: 'Slide exercises',
    summary:
      'The club-page fragment from the lesson, including a new paragraph looked up with getElementById, then the four writing tasks: a list and a link, two stylesheet rules, two JavaScript lines, and one short page.',
    exercises: SLIDE_EXERCISES
  }
]

export function findWebExercise(id: string): WebExercise | undefined {
  for (const chapter of WEB_CHAPTERS) {
    const found = chapter.exercises.find((item) => item.id === id)
    if (found) return found
  }
  return undefined
}
