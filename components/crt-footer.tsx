import { profile, socialLinks } from "@/data/portfolio"

const FOOTER_NAVIGATION = [
  { label: "HOME", href: "/#home" },
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "RESEARCH", href: "/#research" },
  { label: "CREDENTIALS", href: "/credentials" },
  { label: "CONTACT", href: "/#contact" },
] as const

export function CRTFooter() {
  return (
    <footer
      className="px-6 py-12"
      style={{ borderTop: "1px solid var(--crt-border-col)", background: "var(--crt-paper)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <div className="glow text-3xl mb-2" style={{ fontFamily: "VT323, monospace" }}>
              PHAT_NGUYEN
            </div>
            <div className="text-xs glow-dim tracking-widest mb-4">
              {profile.primaryRole.toUpperCase()}
            </div>
            <div className="text-xs leading-relaxed" style={{ color: "var(--crt-brown-dim)" }}>
              {profile.tagline}<br />
              {profile.location}
            </div>
          </div>

          <div>
            <div className="text-xs tracking-widest glow-dim mb-4">NAVIGATE</div>
            <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: "var(--crt-brown)" }}>
              {FOOTER_NAVIGATION.map(({ label, href }) => (
                <div key={label}>
                  <a href={href} className="hover:glow-sm transition-all">
                    {">"} {label}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs tracking-widest glow-dim mb-4">FIND ME</div>
            <div className="space-y-2 text-xs" style={{ color: "var(--crt-brown)" }}>
              {socialLinks.map((link) => (
                <div key={link.platform}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="hover:glow-sm transition-all"
                  >
                    {">"} {link.platform.toUpperCase()}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-xs"
          style={{ borderTop: "1px solid var(--crt-border-col)", color: "var(--crt-brown-dim)" }}
        >
          <div>© 2026 {profile.fullName.toUpperCase()} — ALL RIGHTS RESERVED</div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{
                background: "var(--crt-amber)",
                boxShadow: "0 0 6px var(--crt-amber)",
                animation: "blink 2s step-start infinite",
              }}
              aria-hidden="true"
            />
            <span>APPLIED AI ENGINEER — VIETNAM</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
