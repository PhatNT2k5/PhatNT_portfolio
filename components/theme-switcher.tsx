"use client"

import { useEffect, useRef, useState } from "react"
import {
  AppWindowMac,
  MonitorCog,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react"

import { useTheme, type Theme } from "@/lib/theme-context"

interface ThemeOption {
  readonly id: Theme
  readonly label: string
  readonly shortLabel: string
  readonly description: string
  readonly icon: LucideIcon
}

const THEMES: readonly ThemeOption[] = [
  {
    id: "crt",
    label: "CRT",
    shortLabel: "CRT",
    description: "Warm phosphor terminal",
    icon: TerminalSquare,
  },
  {
    id: "windows",
    label: "Windows 11",
    shortLabel: "Win 11",
    description: "Windows 11 Fluent and Mica",
    icon: MonitorCog,
  },
  {
    id: "macos",
    label: "macOS",
    shortLabel: "macOS",
    description: "Modern macOS Liquid Glass",
    icon: AppWindowMac,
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
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const restoreFocusOnModernThemeRef = useRef(false)
  const activeTheme = THEMES.find((option) => option.id === theme) ?? THEMES[0]
  const ActiveThemeIcon = activeTheme.icon

  useEffect(() => {
    if (!restoreFocusOnModernThemeRef.current || theme === "crt") return

    restoreFocusOnModernThemeRef.current = false
    triggerRef.current?.focus()
  }, [theme])

  const closePicker = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div
      className="theme-switcher"
      data-open={open}
      role="group"
      aria-label="Choose visual theme"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        event.preventDefault()
        closePicker()
      }}
    >
      <span className="theme-switcher-label" aria-hidden="true">
        Appearance
      </span>
      <button
        ref={triggerRef}
        type="button"
        className="theme-switcher-trigger"
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-controls="theme-switcher-options"
        aria-expanded={open}
        aria-label={`${open ? "Close" : "Open"} visual theme picker`}
      >
        <ActiveThemeIcon size={17} strokeWidth={1.8} aria-hidden="true" />
        <span>Theme</span>
      </button>
      <div id="theme-switcher-options" className="theme-switcher-options">
        {THEMES.map((option) => {
          const Icon = option.icon
          const isActive = theme === option.id

          return (
            <button
              key={option.id}
              type="button"
              className="theme-switcher-button"
              data-theme-option={option.id}
              onClick={() => {
                if (theme === "crt" && option.id !== "crt") {
                  restoreFocusOnModernThemeRef.current = true
                }
                setTheme(option.id)
                setOpen(false)
                if (theme !== "crt" && option.id !== "crt") {
                  triggerRef.current?.focus()
                }
              }}
              title={option.description}
              aria-label={`Use ${option.label} theme`}
              aria-pressed={isActive}
              disabled={transitioning}
            >
              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              <span className="theme-switcher-button-label">{option.shortLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
