import type { ReactElement } from 'react'
import { SettingsButton } from './components/SettingsPanel'
import { UpdateBanner, useUpdater } from './components/UpdateBanner'
import { PracticeHome } from './screens/PracticeHome'

export default function App(): ReactElement {
  const updater = useUpdater()

  return (
    <div className="app">
      <header className="topnav">
        <span className="brand">PortableLeetcode</span>
        <SettingsButton updater={updater} />
      </header>
      <UpdateBanner updater={updater} />
      <main>
        <PracticeHome />
      </main>
    </div>
  )
}
