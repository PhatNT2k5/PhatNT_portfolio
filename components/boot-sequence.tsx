"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Cpu } from "lucide-react"

import { profile } from "@/data/portfolio"
import { useTheme } from "@/lib/theme-context"

const BOOT_LINES = [
  "PORTFOLIO OS v2026.1 — PHATNT2K5",
  "PUBLIC PROFILE CHECK... OK",
  "LOADING APPLIED AI MODULES...",
  "COMPUTER_VISION.EXE ...... OK",
  "LLM_AUTOMATION.EXE ....... OK",
  "MLOPS.EXE ................ OK",
  "SIGNAL ACQUIRED [ ████████████ ] 100%",
  `WELCOME — ${profile.displayName.toUpperCase()} — ${profile.primaryRole.toUpperCase()}`,
  "> SYSTEM READY_",
]

interface BootSequenceProps {
  readonly onComplete: () => void
}

export function BootSequence({ onComplete }: BootSequenceProps) {
  const { theme } = useTheme()
  const [lines, setLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [displayedChars, setDisplayedChars] = useState(0)
  const [done, setDone] = useState(false)
  const completedRef = useRef(false)
  const completionTimerRef = useRef<number | null>(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const complete = useCallback((delay = 600) => {
    if (completedRef.current) return

    completedRef.current = true
    setDone(true)
    completionTimerRef.current = window.setTimeout(() => onCompleteRef.current(), delay)
  }, [])

  useEffect(() => {
    return () => {
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (completedRef.current) return

    if (currentLine >= BOOT_LINES.length) {
      const timeout = window.setTimeout(() => complete(), 500)
      return () => window.clearTimeout(timeout)
    }

    const line = BOOT_LINES[currentLine]
    if (displayedChars < line.length) {
      const timeout = window.setTimeout(() => {
        setDisplayedChars((count) => count + 1)
      }, 18)
      return () => window.clearTimeout(timeout)
    }

    const timeout = window.setTimeout(() => {
      setLines((previousLines) => [...previousLines, line])
      setCurrentLine((lineIndex) => lineIndex + 1)
      setDisplayedChars(0)
    }, 80)
    return () => window.clearTimeout(timeout)
  }, [complete, currentLine, displayedChars])

  const currentText =
    currentLine < BOOT_LINES.length
      ? BOOT_LINES[currentLine].slice(0, displayedChars)
      : ""
  const activeLineLength = BOOT_LINES[currentLine]?.length ?? 1
  const progress = Math.min(
    100,
    ((currentLine + displayedChars / activeLineLength) / BOOT_LINES.length) * 100,
  )

  if (theme !== "crt") {
    return (
      <div
        className="os-launch-screen"
        data-launch-theme={theme}
        style={{ opacity: done ? 0 : 1, pointerEvents: done ? "none" : "all" }}
        aria-hidden={done}
        inert={done}
      >
        <div className="os-launch-card">
          <div className="os-launch-titlebar">
            <span className="os-launch-traffic-lights" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="os-launch-title">
              <Cpu size={16} strokeWidth={1.7} aria-hidden="true" />
              Phat Portfolio
            </span>
            <span className="os-launch-version">OS 2026.1</span>
          </div>

          <div className="os-launch-body">
            <div className="os-launch-heading">
              <span className="os-launch-icon" aria-hidden="true">
                <Cpu size={30} strokeWidth={1.6} />
              </span>
              <span>
                <strong>{theme === "windows" ? "Starting workspace" : "Opening workspace"}</strong>
                <small>Initializing {profile.primaryRole.toLowerCase()} profile</small>
              </span>
            </div>

            <div className="os-launch-console" aria-live="polite">
              {lines.map((line) => (
                <div key={line}>
                  <span aria-hidden="true">✓</span>
                  <span>{line}</span>
                </div>
              ))}
              {currentLine < BOOT_LINES.length && (
                <div className="os-launch-console-active">
                  <span aria-hidden="true">›</span>
                  <span>{currentText}<span className="os-launch-cursor" aria-hidden="true" /></span>
                </div>
              )}
            </div>

            <div className="os-launch-footer">
              <span className="os-launch-progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </span>
              <span className="os-launch-progress-label">{Math.round(progress)}%</span>
              <button type="button" onClick={() => complete(0)} className="os-launch-skip">
                Skip intro
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        background: "var(--crt-bg)",
        zIndex: 10000,
        opacity: done ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: done ? "none" : "all",
      }}
      aria-hidden={done}
      inert={done}
    >
      <div className="w-full max-w-2xl px-8 font-mono">
        <div className="mb-8 text-center">
          <div
            className="text-5xl glow"
            style={{ fontFamily: "VT323, monospace", letterSpacing: "0.1em" }}
          >
            PHAT_NGUYEN
          </div>
          <div className="text-xs glow-dim mt-1 tracking-widest">
            {profile.primaryRole.toUpperCase()}
          </div>
        </div>

        <div className="space-y-1 text-sm" aria-live="polite">
          {lines.map((line) => (
            <div key={line} className="glow-sm" style={{ color: "var(--crt-brown)" }}>
              {line}
            </div>
          ))}
          {currentLine < BOOT_LINES.length && (
            <div className="glow-sm" style={{ color: "var(--crt-brown-bright)" }}>
              {currentText}
              <span
                style={{
                  animation: "blink 0.8s step-start infinite",
                  display: "inline-block",
                }}
                aria-hidden="true"
              >
                █
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => complete(0)}
          className="mt-8 text-xs tracking-widest px-3 py-2"
          style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown-dim)" }}
        >
          [ SKIP INTRO ]
        </button>
      </div>
    </div>
  )
}
