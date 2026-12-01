import type { ReactElement } from 'react'
import { UpdateBanner } from './components/UpdateBanner'
import { PracticeHome } from './screens/PracticeHome'

export default function App(): ReactElement {
  return (
    <div className="app">
      <header className="topnav">
        <span className="brand">PortableLeetcode</span>
      </header>
      <UpdateBanner />
      <main>
        <PracticeHome />
      </main>
    </div>
  )
}
