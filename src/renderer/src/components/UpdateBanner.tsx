import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react'

type UpdateState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'up-to-date' }
  | { status: 'available'; version: string; notes: string | null }
  | { status: 'downloading'; version: string; percent: number | null }
  | { status: 'installing'; version: string }
  | { status: 'error'; message: string }
  | { status: 'dismissed' }

const FOCUS_RECHECK_MS = 5 * 60 * 1000

export function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

export interface UpdaterController {
  state: UpdateState
  checkForUpdates: (manual?: boolean) => Promise<void>
  install: () => Promise<void>
  dismiss: () => void
}

export function useUpdater(): UpdaterController {
  const [state, setState] = useState<UpdateState>({ status: 'idle' })
  const stateRef = useRef<UpdateState>(state)
  stateRef.current = state

  const lastCheckAtRef = useRef<number>(0)
  const inFlightRef = useRef<boolean>(false)
  const resetTimerRef = useRef<number | null>(null)

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }
  }, [])

  const checkForUpdates = useCallback(
    async (manual = false): Promise<void> => {
      if (!isTauri() || inFlightRef.current) return
      const current = stateRef.current.status
      if (current === 'downloading' || current === 'installing') return

      inFlightRef.current = true
      lastCheckAtRef.current = Date.now()
      clearResetTimer()

      if (manual) {
        setState({ status: 'checking' })
      }

      try {
        const { check } = await import('@tauri-apps/plugin-updater')
        const update = await check()
        if (update) {
          setState({
            status: 'available',
            version: update.version,
            notes: update.body ?? null
          })
        } else if (manual) {
          setState({ status: 'up-to-date' })
          resetTimerRef.current = window.setTimeout(() => {
            setState((prev) =>
              prev.status === 'up-to-date' ? { status: 'idle' } : prev
            )
          }, 4000)
        }
      } catch (err) {
        if (manual) {
          const message = err instanceof Error ? err.message : String(err)
          setState({ status: 'error', message })
        }
        // Background checks stay quiet when offline or blocked.
      } finally {
        inFlightRef.current = false
      }
    },
    [clearResetTimer]
  )

  useEffect(() => {
    if (!isTauri()) return

    void checkForUpdates(false)

    const onFocus = () => {
      const current = stateRef.current.status
      if (
        current === 'available' ||
        current === 'downloading' ||
        current === 'installing'
      ) {
        return
      }
      if (Date.now() - lastCheckAtRef.current >= FOCUS_RECHECK_MS) {
        void checkForUpdates(false)
      }
    }

    window.addEventListener('focus', onFocus)
    return () => {
      window.removeEventListener('focus', onFocus)
      clearResetTimer()
    }
  }, [checkForUpdates, clearResetTimer])

  const install = useCallback(async (): Promise<void> => {
    if (stateRef.current.status !== 'available') return
    const version = stateRef.current.version
    setState({ status: 'downloading', version, percent: null })

    try {
      const { check } = await import('@tauri-apps/plugin-updater')
      const { relaunch } = await import('@tauri-apps/plugin-process')
      const update = await check()
      if (!update) {
        setState({ status: 'error', message: 'Update no longer available.' })
        return
      }

      let downloaded = 0
      let total: number | null = null

      await update.downloadAndInstall((event) => {
        if (event.event === 'Started') {
          total = event.data.contentLength ?? null
          setState({ status: 'downloading', version, percent: total ? 0 : null })
        } else if (event.event === 'Progress') {
          downloaded += event.data.chunkLength
          const percent =
            total && total > 0
              ? Math.min(99, Math.round((downloaded / total) * 100))
              : null
          setState({ status: 'downloading', version, percent })
        } else if (event.event === 'Finished') {
          setState({ status: 'installing', version })
        }
      })

      setState({ status: 'installing', version })
      await relaunch()
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      setState({ status: 'error', message })
    }
  }, [])

  const dismiss = useCallback(() => {
    clearResetTimer()
    setState({ status: 'dismissed' })
  }, [clearResetTimer])

  return { state, checkForUpdates, install, dismiss }
}

export function UpdateBanner({
  updater
}: {
  updater: UpdaterController
}): ReactElement | null {
  const { state } = updater

  if (
    !isTauri() ||
    state.status === 'idle' ||
    state.status === 'checking' ||
    state.status === 'up-to-date' ||
    state.status === 'dismissed'
  ) {
    return null
  }

  return (
    <div className="update-banner" role="status">
      {state.status === 'available' && (
        <>
          <div className="update-banner-copy">
            <strong>Update {state.version} available</strong>
            {state.notes ? <span className="muted"> — {state.notes}</span> : null}
          </div>
          <div className="update-banner-actions">
            <button
              type="button"
              className="btn"
              onClick={() => void updater.install()}
            >
              Install and restart
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={updater.dismiss}
            >
              Later
            </button>
          </div>
        </>
      )}

      {state.status === 'downloading' && (
        <div className="update-banner-copy">
          Downloading update {state.version}
          {state.percent != null ? ` (${state.percent}%)` : '…'}
        </div>
      )}

      {state.status === 'installing' && (
        <div className="update-banner-copy">
          Installing update {state.version}… restarting
        </div>
      )}

      {state.status === 'error' && (
        <>
          <div className="update-banner-copy">
            Update failed: {state.message}
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={updater.dismiss}
          >
            Dismiss
          </button>
        </>
      )}
    </div>
  )
}
