import { useEffect, useState, type ReactElement } from 'react'

type UpdateState =
  | { status: 'idle' }
  | { status: 'available'; version: string; notes: string | null }
  | { status: 'downloading'; version: string; percent: number | null }
  | { status: 'installing'; version: string }
  | { status: 'error'; message: string }
  | { status: 'dismissed' }

function isTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

export function UpdateBanner(): ReactElement | null {
  const [state, setState] = useState<UpdateState>({ status: 'idle' })

  useEffect(() => {
    if (!isTauri()) return

    let cancelled = false

    ;(async () => {
      try {
        const { check } = await import('@tauri-apps/plugin-updater')
        const update = await check()
        if (cancelled || !update) return
        setState({
          status: 'available',
          version: update.version,
          notes: update.body ?? null
        })
      } catch {
        // Offline / no release yet — stay quiet.
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  if (
    state.status === 'idle' ||
    state.status === 'dismissed' ||
    !isTauri()
  ) {
    return null
  }

  async function install(): Promise<void> {
    if (state.status !== 'available') return
    const version = state.version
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
            <button type="button" className="btn" onClick={() => void install()}>
              Install and restart
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setState({ status: 'dismissed' })}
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
            onClick={() => setState({ status: 'dismissed' })}
          >
            Dismiss
          </button>
        </>
      )}
    </div>
  )
}
