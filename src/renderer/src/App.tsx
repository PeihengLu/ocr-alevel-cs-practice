import { useState, type ReactElement } from 'react'
import { SettingsButton } from './components/SettingsPanel'
import { UpdateBanner, useUpdater } from './components/UpdateBanner'
import { CheatSheet } from './screens/CheatSheet'
import { PracticeHome } from './screens/PracticeHome'

type AppView = 'practice' | 'cheatsheet'

export default function App(): ReactElement {
  const updater = useUpdater()
  const [view, setView] = useState<AppView>('practice')

  return (
    <div className="app">
      <header className="topnav">
        <span className="brand">PortableLeetcode</span>
        <nav className="topnav-links" aria-label="App">
          <button
            type="button"
            className={view === 'practice' ? 'topnav-link active' : 'topnav-link'}
            aria-current={view === 'practice' ? 'page' : undefined}
            onClick={() => setView('practice')}
          >
            Practice
          </button>
          <button
            type="button"
            className={view === 'cheatsheet' ? 'topnav-link active' : 'topnav-link'}
            aria-current={view === 'cheatsheet' ? 'page' : undefined}
            onClick={() => setView('cheatsheet')}
          >
            Cheatsheet
          </button>
        </nav>
        <SettingsButton updater={updater} />
      </header>
      <UpdateBanner updater={updater} />
      <main>{view === 'cheatsheet' ? <CheatSheet /> : <PracticeHome />}</main>
    </div>
  )
}
