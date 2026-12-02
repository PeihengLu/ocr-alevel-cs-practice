#!/usr/bin/env node
/**
 * One-command release script for PortableLeetcode.
 *
 * Usage:
 *   npm run release -- patch
 *   npm run release -- minor
 *   npm run release -- 0.4.2
 *   npm run release -- patch --dry-run
 */
import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const bumpArg = args.find((a) => !a.startsWith('--'))

if (!bumpArg) {
  console.error('Usage: npm run release -- <patch|minor|major|X.Y.Z> [--dry-run]')
  process.exit(1)
}

function run(command, cmdArgs, options = {}) {
  const result = spawnSync(command, cmdArgs, {
    cwd: root,
    stdio: options.capture ? 'pipe' : 'inherit',
    encoding: 'utf8',
    shell: process.platform === 'win32'
  })
  if ((result.status ?? 1) !== 0) {
    if (options.capture && result.stderr) console.error(result.stderr.trim())
    console.error(`\nFailed: ${command} ${cmdArgs.join(' ')}`)
    process.exit(result.status ?? 1)
  }
  return result.stdout?.trim() ?? ''
}

function computeNextVersion(current, spec) {
  if (/^\d+\.\d+\.\d+$/.test(spec)) return spec
  const parts = current.split('.').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    throw new Error(`Invalid current version: ${current}`)
  }
  const [maj, min, pat] = parts
  if (spec === 'patch') return `${maj}.${min}.${pat + 1}`
  if (spec === 'minor') return `${maj}.${min + 1}.0`
  if (spec === 'major') return `${maj + 1}.0.0`
  throw new Error(`Invalid bump argument "${spec}". Use patch, minor, major, or X.Y.Z.`)
}

function replaceOnce(relPath, pattern, replacement) {
  const fullPath = join(root, relPath)
  const before = readFileSync(fullPath, 'utf8')
  if (!pattern.test(before)) {
    throw new Error(`Could not find version pattern in ${relPath}`)
  }
  const after = before.replace(pattern, replacement)
  writeFileSync(fullPath, after, 'utf8')
}

const branch = run('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { capture: true })
if (branch !== 'main') {
  console.error(`Must run from "main" (currently on "${branch}").`)
  process.exit(1)
}

const dirty = run('git', ['status', '--porcelain'], { capture: true })
if (dirty) {
  console.error('Working tree is not clean. Commit or stash your changes first:\n' + dirty)
  process.exit(1)
}

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const currentVersion = pkg.version
const nextVersion = computeNextVersion(currentVersion, bumpArg)
const tag = `app-v${nextVersion}`

if (nextVersion === currentVersion) {
  console.error(`Version is already ${currentVersion}.`)
  process.exit(1)
}

const existingTag = run('git', ['tag', '-l', tag], { capture: true })
if (existingTag) {
  console.error(`Tag ${tag} already exists.`)
  process.exit(1)
}

console.log(`Releasing PortableLeetcode ${currentVersion} -> ${nextVersion} (${tag})${dryRun ? ' [dry-run]' : ''}`)

console.log('\nRunning typecheck and smoke tests…')
run('npm', ['run', 'typecheck'])
run('npm', ['run', 'test:practice'])

if (dryRun) {
  console.log(`\nDry run passed. Would bump to ${nextVersion}, commit, tag ${tag}, and push to origin.`)
  process.exit(0)
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const cur = esc(currentVersion)

replaceOnce(
  'package.json',
  new RegExp(`("name":\\s*"portable-leetcode",\\s*"version":\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)
replaceOnce(
  'package-lock.json',
  new RegExp(`("name":\\s*"portable-leetcode",\\s*"version":\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)
replaceOnce(
  'package-lock.json',
  new RegExp(`("":\\s*\\{\\s*"name":\\s*"portable-leetcode",\\s*"version":\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)
replaceOnce(
  'src-tauri/tauri.conf.json',
  new RegExp(`("productName":\\s*"PortableLeetcode",\\s*"version":\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)
replaceOnce(
  'src-tauri/Cargo.toml',
  new RegExp(`(name\\s*=\\s*"portable-leetcode"\\s*\\nversion\\s*=\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)
replaceOnce(
  'src-tauri/Cargo.lock',
  new RegExp(`(name\\s*=\\s*"portable-leetcode"\\s*\\nversion\\s*=\\s*")${cur}(")`),
  `$1${nextVersion}$2`
)

run('git', [
  'add',
  'package.json',
  'package-lock.json',
  'src-tauri/tauri.conf.json',
  'src-tauri/Cargo.toml',
  'src-tauri/Cargo.lock'
])
run('git', ['commit', '-m', `[release] Bump version to ${nextVersion}`])
run('git', ['tag', tag])
run('git', ['push', 'origin', 'main', tag])

console.log(`\nPushed ${tag}. GitHub Actions will build, sign, and auto-publish once macOS and Windows succeed.`)
