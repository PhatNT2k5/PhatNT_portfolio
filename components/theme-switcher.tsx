"use client"

import { useTheme, type Theme } from "@/lib/theme-context"

interface ThemeOption {
  readonly id: Theme
  readonly label: string
  readonly icon: string
  readonly description: string
}

const THEMES: readonly ThemeOption[] = [
  {
    id: "crt",
    label: "CRT",
    icon: "█",
    description: "Warm phosphor terminal",
  },
  {
    id: "windows",
    label: "WIN XP",
    icon: "⊞",
    description: "Windows 11 Fluent and Mica",
  },
  {
    id: "macos",
    label: "MAC OS",
    icon: "⌘",
    description: "Modern macOS Liquid Glass",
  },
]

function StaticCanvas() {
  return <div className="theme-static fixed inset-0 pointer-events-none" aria-hidden="true" />
}

export function ThemeTransition() {
  const { transitioning, transitionTarget } = useTheme()
  if (!transitioning || !transitionTarget) return null

  return (
    <>
      <StaticCanvas />
      <div
        className="theme-flash fixed inset-0 pointer-events-none"
        data-transition-theme={transitionTarget}
        aria-hidden="true"
      />
    </>
  )
}

export function ThemeSwitcher() {
  const { theme, setTheme, transitioning } = useTheme()

  return (
    <div
      className="theme-switcher"
      role="group"
      aria-label="Choose visual theme"
    >
      <span className="theme-switcher-label">THEME</span>
      <div id="theme-switcher-options" className="theme-switcher-options">
        {THEMES.map((option) => {
          const isActive = theme === option.id
          const showBrackets = isActive && option.id !== "macos"

          return (
            <button
              key={option.id}
              type="button"
              className="theme-switcher-button"
              data-theme-option={option.id}
              onClick={() => setTheme(option.id)}
              title={option.description}
              aria-label={`Use ${option.label} theme`}
              aria-pressed={isActive}
              disabled={transitioning}
            >
              <span aria-hidden="true">
                {showBrackets ? "[ " : ""}
                {option.icon} {option.label}
                {showBrackets ? " ]" : ""}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
