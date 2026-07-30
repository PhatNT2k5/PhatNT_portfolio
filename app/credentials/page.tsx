import type { Metadata } from "next"
import Link from "next/link"

import { CredentialsBrowser } from "@/components/credentials-browser"
import { CRTFooter } from "@/components/crt-footer"
import { CRTNav } from "@/components/crt-nav"
import { CRTOverlay } from "@/components/crt-overlay"
import { ThemeSwitcher, ThemeTransition } from "@/components/theme-switcher"
import { getPublicCredentials } from "@/data/credentials.server"

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Browse all 79 public Coursera credentials earned by Phat Nguyen, with search, category and type filters, and completion-date sorting.",
}

export default function CredentialsPage() {
  const credentials = getPublicCredentials()

  return (
    <main className="min-h-screen flicker" style={{ background: "var(--crt-bg)" }}>
      <CRTOverlay />
      <ThemeTransition />
      <ThemeSwitcher />
      <CRTNav />

      <div style={{ paddingTop: "var(--shell-nav-height)" }}>
        <header className="mx-auto max-w-6xl px-6 pb-12 pt-12 md:pb-16 md:pt-16">
          <Link
            href="/"
            className="mb-8 inline-block text-xs tracking-[0.18em] glow-dim"
          >
            &lt;- RETURN HOME
          </Link>
          <div className="mb-3 text-xs tracking-[0.2em] glow-dim" aria-hidden="true">
            -- CREDENTIALS.DB --------------------------------------------
          </div>
          <h1
            className="glow leading-none"
            style={{
              fontFamily: "VT323, monospace",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              overflowWrap: "anywhere",
            }}
          >
            <span className="credentials-title-crt">CREDENTIAL_ARCHIVE</span>
            <span className="credentials-title-modern">Credential archive</span>
          </h1>
          <p
            className="mt-5 max-w-3xl text-sm leading-relaxed md:text-base"
            style={{ color: "var(--crt-brown-dim)" }}
          >
            A complete record of 79 Coursera courses and specializations across
            applied AI, MLOps, software engineering, data, and research practice.
            Search the archive or filter it by learning track.
          </p>
        </header>

        <CredentialsBrowser credentials={credentials} />
      </div>

      <CRTFooter />
    </main>
  )
}
