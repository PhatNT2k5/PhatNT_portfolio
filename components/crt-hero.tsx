"use client"

import { useEffect, useState } from "react"
import { DigitRecognizer } from "@/components/digit-recognizer"
import { hero, heroMetrics, profile, projects } from "@/data/portfolio"

const selectedProjectNames = projects
  .map((project) => project.title.toUpperCase())
  .join("  ")

const TICKER_ITEMS = [
  "▶ APPLIED AI ENGINEER — VIETNAM",
  "◆ COMPUTER VISION  OCR  LLM AUTOMATION  MLOPS",
  `▶ FPT UNIVERSITY — GPA ${profile.gpa}`,
  "◆ SPRINGER LNEE CO-AUTHOR — 2026",
  "▶ 4 N8N WORKFLOWS — E-COMMERCE AUTOMATION",
  `◆ SELECTED: ${selectedProjectNames}`,
  "▶ BUILDING PRACTICAL AI PRODUCTS PEOPLE CAN USE",
  "◆ GITHUB: PHATNT2K5",
]

export function CRTTicker() {
  const doubledItems = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      className="ticker-marquee overflow-hidden border-y text-xs tracking-widest"
      style={{
        borderColor: "var(--crt-border-col)",
        background: "var(--crt-paper)",
        color: "var(--crt-brown-dim)",
      }}
      aria-label="Portfolio highlights. The ticker pauses while hovered."
    >
      <div className="marquee-track min-h-10 items-center" aria-hidden="true">
        {doubledItems.map((item, index) => (
          <span key={`${item}-${index}`} className="block shrink-0 whitespace-nowrap px-8 py-2 leading-5">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function CRTHero() {
  const [dots, setDots] = useState("")

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setDots((currentDots) => (currentDots.length >= 3 ? "" : `${currentDots}.`))
    }, 500)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-14"
      style={{ background: "var(--crt-bg)", minHeight: "calc(100svh - 7rem)" }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl sm:pr-24 2xl:pr-0">
        <div className="hero-workstation-grid">
          <div className="hero-identity min-w-0">
            <div className="mb-5 text-xs tracking-[0.28em] glow-dim">
              C:\PORTFOLIO\&gt; LOADING_NGUYEN_THANH_PHAT{dots}
            </div>

            <h1 className="mb-5" aria-label="Phat Nguyen">
              <span
                className="block leading-[0.78] glow flicker"
                style={{
                  fontFamily: "VT323, monospace",
                  fontSize: "clamp(4.25rem, 9vw, 8.5rem)",
                  letterSpacing: "0.035em",
                  color: "var(--crt-brown-bright)",
                }}
              >
                PHAT
              </span>
              <span
                className="block leading-[0.78] glow flicker"
                style={{
                  fontFamily: "VT323, monospace",
                  fontSize: "clamp(4.25rem, 9vw, 8.5rem)",
                  letterSpacing: "0.035em",
                  color: "var(--crt-brown-bright)",
                }}
              >
                NGUYEN
              </span>
            </h1>

            <div
              className="mb-3 glow-sm"
              style={{
                fontFamily: "VT323, monospace",
                fontSize: "clamp(1.25rem, 3vw, 2rem)",
                color: "var(--crt-brown)",
                letterSpacing: "0.18em",
              }}
            >
              {profile.primaryRole.toUpperCase()}
            </div>

            <p className="mb-6 max-w-xl text-xs leading-relaxed tracking-[0.12em] glow-dim sm:text-sm">
              ◆ {hero.headline.toUpperCase()}
            </p>
          </div>

          <div className="hero-digit-demo min-w-0">
            <DigitRecognizer />
          </div>

          <div className="hero-intro min-w-0">
            <div
              className="crt-border mb-7 max-w-xl p-5 text-left text-sm leading-relaxed"
              style={{ background: "var(--crt-paper)" }}
            >
              <div className="mb-2">
                <span style={{ color: "var(--crt-brown-dim)" }}>$</span>{" "}
                <span className="glow-sm">whoami</span>
              </div>
              <p className="mb-3" style={{ color: "var(--crt-brown)" }}>
                {hero.description}
              </p>
              <div className="text-xs" style={{ color: "var(--crt-brown-dim)" }}>
                $ echo &quot;{profile.tagline}&quot;
                <span className="ml-1 cursor" aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                className="hero-cta-primary px-5 py-3 text-xs tracking-[0.18em] transition-all duration-100"
                style={{
                  border: "1px solid var(--crt-brown)",
                  color: "var(--crt-brown-bright)",
                  background: "color-mix(in srgb, var(--crt-brown) 7%, transparent)",
                }}
              >
                [ {hero.primaryCta.label.toUpperCase()} ]
              </a>
              <a
                href={hero.secondaryCta.href}
                className="hero-cta-secondary px-5 py-3 text-xs tracking-[0.18em] transition-all duration-100"
                style={{
                  border: "1px solid var(--crt-border-col)",
                  color: "var(--crt-brown-dim)",
                  background: "transparent",
                }}
              >
                [ {hero.secondaryCta.label.toUpperCase()} ]
              </a>
            </div>
          </div>

        </div>

        <dl
          className="hero-metrics mt-10 grid grid-cols-2 gap-px lg:mt-12 lg:grid-cols-4"
          style={{ background: "var(--crt-border-col)", border: "1px solid var(--crt-border-col)" }}
        >
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="min-w-0 p-4" style={{ background: "var(--crt-paper)" }}>
              <dt className="mb-1 text-[0.62rem] tracking-[0.13em]" style={{ color: "var(--crt-brown-dim)" }}>
                {metric.label.toUpperCase()}
              </dt>
              <dd
                className="break-words glow-sm"
                style={{
                  fontFamily: "VT323, monospace",
                  fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)",
                  color: "var(--crt-brown-bright)",
                }}
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
