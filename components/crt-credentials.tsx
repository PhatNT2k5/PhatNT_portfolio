import Link from "next/link"

import { featuredCredentials } from "@/data/portfolio"

export function CRTCredentials() {
  return (
    <section id="credentials" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          CREDENTIALS.DIR
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          SELECTED LEARNING THAT SUPPORTS HOW I BUILD, DEPLOY, AND EVALUATE AI SYSTEMS
        </div>
      </div>

      <div
        className="os-surface-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
        style={{ border: "1px solid var(--crt-border-col)" }}
      >
        {featuredCredentials.map((credential, index) => (
          <article
            key={credential.id}
            className="os-surface-card p-6 flex flex-col"
            style={{ background: "var(--crt-paper)", border: "1px solid var(--crt-border-col)" }}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <span className="text-xs glow-dim">[{String(index + 1).padStart(2, "0")}]</span>
              <span className="text-xs text-right" style={{ color: "var(--crt-brown-dim)" }}>
                {credential.type.toUpperCase()}
              </span>
            </div>
            <h3
              className="glow-sm leading-tight mb-3"
              style={{ fontFamily: "VT323, monospace", fontSize: "1.45rem" }}
            >
              {credential.displayTitle}
            </h3>
            <div className="text-xs mb-4" style={{ color: "var(--crt-brown-dim)" }}>
              {credential.issuer} · {credential.issued}
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {credential.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-0.5"
                  style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown)" }}
                >
                  {skill}
                </span>
              ))}
            </div>
            <a
              href={credential.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto text-xs tracking-widest pt-3"
              style={{ color: "var(--crt-brown-bright)", borderTop: "1px solid var(--crt-border-col)" }}
            >
              VERIFY CREDENTIAL ▶
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/credentials"
          className="inline-block text-xs tracking-[0.2em] px-6 py-3"
          style={{ border: "1px solid var(--crt-brown)", color: "var(--crt-brown-bright)" }}
        >
          [ VIEW ALL 79 CREDENTIALS ]
        </Link>
      </div>
    </section>
  )
}
