# Opening PortableLeetcode (no install)

Shipped builds are **installer-free**. SQL runs in bundled SQLite, so the computer that runs the app does not need Docker, Homebrew, or a database server.

## macOS

`release/mac-arm64/PortableLeetcode.app`

### Gatekeeper (first open)

The app is **unsigned** (no Apple Developer ID). If macOS blocks double-click:

1. **Finder** → right-click (or Control-click) the `.app` → **Open** → **Open**
2. Or once: `xattr -cr "/path/to/PortableLeetcode.app"` then double-click

No installer. Copy the `.app` anywhere (USB, Desktop).

### What the app stores (Mac)

Progress is a SQLite file, `portable-leetcode.sqlite`, in the app's user-data folder. Each Run Query uses a temporary in-memory database. Nothing is left listening on a port when you quit.

Build with `npm run pack:mac`, or both platforms with `npm run deploy`. Electron ships its English locale pack only.

### Tauri (optional smaller shell)

```bash
npm run tauri:dev
npm run tauri:build
```

Mac app lands under `src-tauri/target/release/bundle/macos/PortableLeetcode.app` (about 21 MB with bundled Pyodide). Electron `npm run deploy` stays the primary ship path until Tauri is fully verified.

## Tauri auto-updates

Installed Tauri builds can check GitHub Releases for a newer signed package and install it in-app.

### One-time signing setup

1. Private key lives at `~/.tauri/portable-leetcode.key` (already generated on this machine). **Never commit it.**
2. Public key is embedded in `src-tauri/tauri.conf.json` → `plugins.updater.pubkey`.
3. Add GitHub Actions secrets on `PeihengLu/ocr-alevel-cs-practice`:
   - `TAURI_SIGNING_PRIVATE_KEY` — full contents of the `.key` file
   - `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` — empty string if the key has no password

### Publish an update

- **One-command release (preferred):** commit your feature changes on `main`, then run:
  ```bash
  npm run release -- patch    # or minor / major / 0.5.0
  ```
  This runs `typecheck` and `test:practice`, bumps `version` across `package.json`, `package-lock.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, and `src-tauri/Cargo.lock`, commits, tags `app-vX.Y.Z`, and pushes. `.github/workflows/tauri-release.yml` builds and signs macOS + Windows in parallel, merges `latest.json`, and auto-publishes the release once both jobs succeed.
- **Local Mac fallback:** `npm run tauri:build:signed`, then upload `PortableLeetcode.app.tar.gz`, `PortableLeetcode.app.tar.gz.sig`, and `latest.json` to a GitHub Release.
- Endpoint the app polls:
  `https://github.com/PeihengLu/ocr-alevel-cs-practice/releases/latest/download/latest.json`

Students with an older Tauri build see an update banner when online; progress stays in the user-data SQLite file across updates.

### Windows note

Local Mac builds use `--bundles app`. Windows updater packages need an NSIS installer (`--bundles nsis`), which the release workflow builds on `windows-latest`.

## Windows (portable)

| Artifact | Path |
| --- | --- |
| Unpacked folder (always) | `release/win-unpacked/` → run `PortableLeetcode.exe` |
| Portable exe (when the build host can produce it) | `release/PortableLeetcode-0.1.0-portable.exe` |
| Zip handoff (optional) | Zip the `win-unpacked` folder or ship the portable `.exe` |

### How to hand it over

1. Send a zip (or USB copy) of either:
   - the portable `.exe`, **or**
   - the `win-unpacked` folder
2. Unzip if needed
3. Double-click **PortableLeetcode.exe** (or the portable exe)
4. No installer and no database server to set up

Windows Defender / SmartScreen may warn on unsigned builds — choose **More info** → **Run anyway**.

### What the app stores (Windows)

Progress is `portable-leetcode.sqlite` under the app's user-data folder (`%APPDATA%`). Each Run Query uses a temporary in-memory database.

### Build (maintainers)

```bash
# Mac zip and Windows zip, side by side in release/deploy/
npm run deploy

# Or one platform:
npm run pack:mac
npm run dist:win
```

- **From macOS:** electron-builder can emit `win-unpacked/` without Wine. The NSIS **portable** `.exe` may require Wine; if it fails, ship a zip of `win-unpacked/` or rebuild on Windows.
- **From Windows:** same command; prefer the portable `.exe` for single-file handoff.
- SQLite ships as one wasm file (`sql-wasm.wasm`, about 670 KB) beside the app. The same file is used on Mac and Windows.

SQL questions ship in `Contents/Resources/samples/sql-basics` (Mac) or `resources/samples/sql-basics` (Windows) and load on startup. Python chapters are built into the app.
