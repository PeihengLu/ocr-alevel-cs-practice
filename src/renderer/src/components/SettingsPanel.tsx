import { useEffect, useState, type ReactElement } from 'react'
import { applyTheme, readTheme, type ThemeChoice } from '../theme'
import { isTauri, type UpdaterController } from './UpdateBanner'

function updateStatusText(updater: UpdaterController, inApp: boolean): string {
  if (!inApp) return 'Update checks run in the installed app.'
  const { state } = updater
  switch (state.status) {
    case 'checking':
      return 'Checking for updates…'
    case 'up-to-date':
      return 'You are on the latest version.'
    case 'available':
      return `Version ${state.version} is ready to install.`
    case 'downloading':
      return state.percent != null
        ? `Downloading update ${state.version} (${state.percent}%).`
        : `Downloading update ${state.version}…`
    case 'installing':
      return `Installing update ${state.version}. The app will restart.`
    case 'error':
      return state.message
    case 'dismissed':
      return 'An update was postponed. You can check again now.'
    case 'idle':
      return 'The app also checks when it opens, and again when you come back to it.'
  }
}

export function SettingsButton({
  updater
}: {
  updater: UpdaterController
}): ReactElement {
  const [open, setOpen] = useState(false)
  const [version, setVersion] = useState<string | null>(null)
  const [theme, setTheme] = useState<ThemeChoice>(() => readTheme())
  const inApp = isTauri()
  const { status } = updater.state
  const busy = status === 'checking' || status === 'downloading' || status === 'installing'

  useEffect(() => {
    if (!inApp) return
    let cancelled = false
    void import('@tauri-apps/api/app')
      .then(({ getVersion }) => getVersion())
      .then((value) => {
        if (!cancelled) setVersion(value)
      })
      .catch(() => {
        if (!cancelled) setVersion(null)
      })
    return () => {
      cancelled = true
    }
  }, [inApp])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function chooseTheme(next: ThemeChoice): void {
    setTheme(next)
    applyTheme(next)
  }

  const checkLabel = status === 'checking' ? 'Checking…' : 'Check for updates'

  return (
    <>
      <button
        type="button"
        className="btn btn-secondary topnav-end"
        onClick={() => setOpen(true)}
      >
        Settings
      </button>
      {open && (
        <div
          className="settings-backdrop"
          onClick={() => setOpen(false)}
        >
          <section
            className="settings-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="eyebrow">PortableLeetcode</p>
            <h2 id="settings-title">Settings</h2>
            <p className="muted settings-version">
              {version ? `Version ${version}` : 'Version shown in the installed app'}
            </p>

            <div className="settings-row">
              <div>
                <h3>Appearance</h3>
                <p className="muted">This choice stays on this computer.</p>
              </div>
            </div>
            <div className="theme-switch" role="group" aria-label="Appearance">
              <button
                type="button"
                className={theme === 'light' ? 'btn' : 'btn btn-secondary'}
                aria-pressed={theme === 'light'}
                onClick={() => chooseTheme('light')}
              >
                Light
              </button>
              <button
                type="button"
                className={theme === 'dark' ? 'btn' : 'btn btn-secondary'}
                aria-pressed={theme === 'dark'}
                onClick={() => chooseTheme('dark')}
              >
                Dark
              </button>
            </div>

            <div className="settings-row">
              <div>
                <h3>Updates</h3>
                <p className="muted">{updateStatusText(updater, inApp)}</p>
              </div>
            </div>
            <div className="btn-row">
              <button
                type="button"
                className="btn"
                disabled={!inApp || busy}
                onClick={() => void updater.checkForUpdates(true)}
              >
                {checkLabel}
              </button>
              {status === 'available' && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void updater.install()}
                >
                  Install and restart
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
