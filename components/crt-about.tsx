"use client"

import Image from "next/image"

import { education, heroMetrics, profile } from "@/data/portfolio"

const currentEducation = education[0]

const FOCUS_AREAS = [
  { name: "APPLIED AI", role: "END-TO-END PRODUCT SYSTEMS", status: "ACTIVE" },
  { name: "COMPUTER VISION", role: "DETECTION + OCR", status: "ACTIVE" },
  { name: "LLM AUTOMATION", role: "APIS + WORKFLOWS", status: "ACTIVE" },
  { name: "MLOPS", role: "SERVING + EVALUATION", status: "ACTIVE" },
  { name: "AUDIO RESEARCH", role: "BASELINES + METRICS", status: "LEARNING" },
] as const

export function CRTAbout() {
  return (
    <section id="about" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          ABOUT.TXT
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div>
          <div className="about-intro-grid">
            <figure className="about-portrait">
              <div className="about-portrait-titlebar" aria-hidden="true">
                <span className="about-portrait-app-icon">PN</span>
                <span className="about-portrait-traffic-lights">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="about-portrait-title about-portrait-title-crt">
                  SUBJECT_01.JPG
                </span>
                <span className="about-portrait-title about-portrait-title-windows">
                  Profile.jpg — Photos
                </span>
                <span className="about-portrait-title about-portrait-title-macos">
                  Phat Nguyen
                </span>
                <span className="about-portrait-index">01</span>
              </div>

              <div className="about-portrait-image">
                <Image
                  src="/phat-nguyen-profile.png"
                  alt="Phat Nguyen, Applied AI Engineer"
                  width={1235}
                  height={1274}
                  sizes="(max-width: 639px) 390px, (max-width: 1023px) 480px, 360px"
                  className="about-portrait-photo"
                />
                <span className="about-portrait-reticle" aria-hidden="true" />
              </div>

              <figcaption className="about-portrait-caption">
                <span>PHAT_NGUYEN</span>
                <span>APPLIED_AI</span>
              </figcaption>
            </figure>

            <div
              className="about-bio-card p-6 crt-border text-sm leading-relaxed space-y-4"
              style={{ background: "var(--crt-paper)", color: "var(--crt-brown)" }}
            >
              <div className="text-xs tracking-widest glow-dim mb-2">$ cat bio.txt</div>
              <p>{profile.shortBio}</p>
              <p>{profile.longBio}</p>
              <p style={{ color: "var(--crt-brown-dim)" }}>
                {currentEducation.program} · {currentEducation.institution} · {currentEducation.location}
              </p>
              <div className="pt-3" style={{ borderTop: "1px solid var(--crt-border-col)" }}>
                <span
                  className="inline-flex items-center gap-2 text-xs tracking-widest"
                  style={{ color: "var(--crt-amber)" }}
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "var(--crt-amber)",
                      boxShadow: "0 0 6px var(--crt-amber)",
                      animation: "blink 2s step-start infinite",
                    }}
                    aria-hidden="true"
                  />
                  BASED IN VIETNAM — OPEN TO APPLIED AI OPPORTUNITIES
                </span>
              </div>
            </div>
          </div>

          <dl className="os-surface-grid grid grid-cols-2 gap-0" style={{ border: "1px solid var(--crt-border-col)" }}>
            {heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="os-surface-card p-4"
                style={{
                  borderRight: "1px solid var(--crt-border-col)",
                  borderBottom: "1px solid var(--crt-border-col)",
                  background: "var(--crt-paper)",
                }}
              >
                <dd className="glow" style={{ fontFamily: "VT323, monospace", fontSize: "2rem" }}>
                  {metric.value}
                </dd>
                <dt className="text-xs" style={{ color: "var(--crt-brown-dim)" }}>
                  {metric.label.toUpperCase()}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div className="text-xs tracking-widest glow-dim mb-4">
            $ ls ./focus — {FOCUS_AREAS.filter((area) => area.status === "ACTIVE").length} ACTIVE
          </div>
          <div className="os-surface-grid grid space-y-0" style={{ border: "1px solid var(--crt-border-col)" }}>
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.name}
                className="os-surface-card crt-hover-row p-4 group transition-all duration-100"
                style={{ borderBottom: "1px solid var(--crt-border-col)", background: "var(--crt-paper)" }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span
                      className="group-hover:glow-sm transition-all"
                      style={{ fontFamily: "VT323, monospace", fontSize: "1.2rem", color: "var(--crt-brown-bright)" }}
                    >
                      {area.name}
                    </span>
                    <div className="text-xs mt-0.5" style={{ color: "var(--crt-brown-dim)" }}>
                      {area.role}
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--crt-brown-dim)" }}>
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{
                        background: area.status === "ACTIVE" ? "var(--crt-amber)" : "var(--crt-brown-dim)",
                        boxShadow: area.status === "ACTIVE" ? "0 0 6px var(--crt-amber)" : "none",
                      }}
                      aria-hidden="true"
                    />
                    {area.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-5 crt-border" style={{ background: "var(--crt-paper)" }}>
            <div className="text-xs tracking-widest glow-dim mb-3">EDUCATION FOCUS</div>
            <div className="flex flex-wrap gap-2">
              {currentEducation.focus.map((focusArea) => (
                <span
                  key={focusArea}
                  className="text-xs px-2 py-1"
                  style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown)" }}
                >
                  {focusArea}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
