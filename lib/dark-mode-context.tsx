'use client'

// Dark mode context stub — Superpower design is light-only.
// This file is kept as a reference stub. useDarkMode() is no longer used.

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function useDarkMode() {
  return { isDark: false, toggleDarkMode: () => {} }
}
