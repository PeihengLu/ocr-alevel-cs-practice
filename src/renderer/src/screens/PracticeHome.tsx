import { useState, type ReactElement } from 'react'
import type { PythonTrack } from '../../../shared/python/chapters'
import { PythonPractice } from './PythonPractice'
import { StudentPractice } from './StudentPractice'
import { WebPractice } from './WebPractice'

type PracticeArea = PythonTrack | 'sql' | 'web'

const AREAS: { id: PracticeArea; label: string }[] = [
  { id: 'basics', label: 'Programming Basics' },
  { id: 'structures', label: 'Data Structures' },
  { id: 'past-papers', label: 'Past Papers' },
  { id: 'sql', label: 'SQL' },
  { id: 'web', label: 'Web technologies' }
]

export function PracticeHome(): ReactElement {
  const [area, setArea] = useState<PracticeArea>('basics')

  return (
    <>
      <div className="subject-switch" role="tablist" aria-label="Practice area">
        {AREAS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={area === item.id}
            className={area === item.id ? 'subject-tab active' : 'subject-tab'}
            onClick={() => setArea(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {area === 'sql' ? (
        <StudentPractice />
      ) : area === 'web' ? (
        <WebPractice />
      ) : (
        <PythonPractice track={area} />
      )}
    </>
  )
}
