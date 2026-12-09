export type ThemeChoice = 'light' | 'dark'

const STORAGE_KEY = 'portable-leetcode.theme'

export function readTheme(): ThemeChoice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // Private browsing can block storage. Fall back to light.
  }
  return 'light'
}

export function applyTheme(theme: ThemeChoice): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // The choice still applies for this session.
  }
}
