"use client"

import { useEffect, useState } from "react"
import { useTheme } from "@/lib/theme-context"
import { ThemeSwitcher, ThemeTransition } from "@/components/theme-switcher"
import { CRTOverlay } from "@/components/crt-overlay"
import { BootSequence } from "@/components/boot-sequence"
import { CRTNav } from "@/components/crt-nav"
import { CRTTicker, CRTHero } from "@/components/crt-hero"
import { CRTAbout } from "@/components/crt-about"
import { CRTProjects } from "@/components/crt-projects"
import { CRTExperience } from "@/components/crt-experience"
import { CRTResearch } from "@/components/crt-research"
import { CRTServices } from "@/components/crt-services"
import { CRTCredentials } from "@/components/crt-credentials"
import { CRTContact } from "@/components/crt-contact"
import { CRTFooter } from "@/components/crt-footer"
import { profile, socialLinks } from "@/data/portfolio"

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.displayName,
  description: profile.shortBio,
  jobTitle: profile.primaryRole,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "VN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
  sameAs: socialLinks.filter((link) => link.external).map((link) => link.href),
}

function SiteContent() {
  const [booted, setBooted] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    if (!booted) return

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]:not(#home)"),
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("crt-reveal-visible")
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    )

    revealTargets.forEach((target) => {
      target.classList.add("crt-reveal-section")
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [booted])

  return (
    <main
      className="min-h-screen"
      style={{
        background: "var(--crt-bg)",
        animation: theme === "crt" ? "flicker 7s infinite" : "none",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData).replaceAll("<", "\\u003c"),
        }}
      />
      <CRTOverlay />
      <ThemeTransition />
      <div aria-hidden={!booted} inert={!booted}>
        <ThemeSwitcher />
      </div>
      <BootSequence onComplete={() => setBooted(true)} />

      <div
        className={booted ? "site-content site-content-ready" : "site-content"}
        style={{ opacity: booted ? 1 : 0, transition: "opacity 0.4s ease" }}
        aria-hidden={!booted}
        inert={!booted}
      >
        <CRTNav />

        <div style={{ paddingTop: "var(--shell-nav-height)" }}>
          <CRTTicker />
        </div>

        <CRTHero />

        <CRTAbout />

        <CRTServices />

        <CRTProjects />

        <CRTExperience />

        <CRTResearch />

        <CRTCredentials />

        <CRTContact />
        <CRTFooter />
      </div>
    </main>
  )
}

export default function Home() {
  return <SiteContent />
}
