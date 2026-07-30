"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"

export type Theme = "crt" | "windows" | "macos"

interface ThemeContextValue {
  theme: Theme
  setTheme: (t: Theme) => void
  transitioning: boolean
  transitionTarget: Theme | null
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "crt",
  setTheme: () => {},
  transitioning: false,
  transitionTarget: null,
})

const THEME_STORAGE_KEY = "phat-portfolio-theme"
const THEMES: readonly Theme[] = ["crt", "windows", "macos"]

function isTheme(value: string | null): value is Theme {
  return value !== null && THEMES.includes(value as Theme)
}

function getStoredTheme(): Theme | null {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(savedTheme) ? savedTheme : null
  } catch {
    return null
  }
}

function storeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // The visual theme still works for the current session when storage is unavailable.
  }
}

function subscribeToHydration(): () => void {
  return () => {}
}

function getClientHydrationSnapshot(): boolean {
  return true
}

function getServerHydrationSnapshot(): boolean {
  return false
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  )
  const [selectedTheme, setThemeRaw] = useState<Theme | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [transitionTarget, setTransitionTarget] = useState<Theme | null>(null)
  const transitionTimersRef = useRef<number[]>([])
  const theme = selectedTheme ?? (hydrated ? getStoredTheme() : null) ?? "crt"

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((timerId) => window.clearTimeout(timerId))
    transitionTimersRef.current = []
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = "light"

    if (hydrated) {
      delete document.documentElement.dataset.themePending
      storeTheme(theme)
    }
  }, [hydrated, theme])

  useEffect(() => clearTransitionTimers, [clearTransitionTimers])

  const setTheme = useCallback((next: Theme) => {
    if (next === theme || transitioning) return

    clearTransitionTimers()
    setTransitionTarget(next)
    setTransitioning(true)

    const swapTimer = window.setTimeout(() => {
      setThemeRaw(next)
    }, 350)
    const finishTimer = window.setTimeout(() => {
      setTransitioning(false)
      setTransitionTarget(null)
      transitionTimersRef.current = []
    }, 750)

    transitionTimersRef.current = [swapTimer, finishTimer]
  }, [clearTransitionTimers, theme, transitioning])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, transitioning, transitionTarget }}>
      <div data-theme={theme} className="theme-root" style={{ minHeight: "100vh" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
