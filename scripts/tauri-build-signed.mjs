#!/usr/bin/env node
/**
 * Signed Tauri build for auto-updater artifacts.
 * Expects the private key at ~/.tauri/portable-leetcode.key
 * (or TAURI_SIGNING_PRIVATE_KEY already set).
 */
import { spawnSync } from 'node:child_process'
import { homedir } from 'node:os'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const keyPath = join(homedir(), '.tauri', 'portable-leetcode.key')

if (!process.env.TAURI_SIGNING_PRIVATE_KEY) {
  if (!existsSync(keyPath)) {
    console.error(
      `Missing signing key at ${keyPath}.\n` +
        'Generate with: npx tauri signer generate -w ~/.tauri/portable-leetcode.key'
    )
    process.exit(1)
  }
  process.env.TAURI_SIGNING_PRIVATE_KEY = keyPath
}

if (process.env.TAURI_SIGNING_PRIVATE_KEY_PASSWORD === undefined) {
  process.env.TAURI_SIGNING_PRIVATE_KEY_PASSWORD = ''
}

const result = spawnSync('npx', ['tauri', 'build', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32'
})

process.exit(result.status ?? 1)
