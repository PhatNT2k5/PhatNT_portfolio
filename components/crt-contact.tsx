import { profile, socialLinks } from "@/data/portfolio"

const githubLink = socialLinks.find((link) => link.platform === "github")
const linkedinLink = socialLinks.find((link) => link.platform === "linkedin")
const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio inquiry")}`

const INFO_ROWS = [
  { label: "EMAIL", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GITHUB", value: "github.com/PhatNT2k5", href: githubLink?.href },
  { label: "LINKEDIN", value: "Phát Nguyễn", href: linkedinLink?.href },
  { label: "LOCATION", value: profile.location, href: undefined },
] as const

const STATUS_ROWS = [
  { label: "PRIMARY ROLE", value: profile.primaryRole },
  { label: "CURRENT", value: profile.supportingRole },
  { label: "FOCUS", value: "CV · OCR · LLM AUTOMATION" },
  { label: "CONTACT", value: "EMAIL PREFERRED" },
] as const

export function CRTContact() {
  return (
    <section id="contact" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          CONTACT.SH
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          START A CONVERSATION ABOUT APPLIED AI
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="p-6 crt-border" style={{ background: "var(--crt-paper)" }}>
            <div className="text-xs tracking-widest glow-dim mb-4">CONTACT INFO</div>
            <dl className="space-y-3 text-sm" style={{ color: "var(--crt-brown)" }}>
              {INFO_ROWS.map((row) => (
                <div key={row.label} className="flex flex-col sm:flex-row gap-1 sm:gap-4">
                  <dt
                    className="sm:w-28 shrink-0 text-xs tracking-widest"
                    style={{ color: "var(--crt-brown-dim)" }}
                  >
                    {row.label}
                  </dt>
                  <dd className="break-all">
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="p-6 crt-border" style={{ background: "var(--crt-paper)" }}>
            <div className="text-xs tracking-widest glow-dim mb-4">SYSTEM STATUS</div>
            <dl className="space-y-3">
              {STATUS_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 text-xs pb-2"
                  style={{ borderBottom: "1px solid var(--crt-border-col)" }}
                >
                  <dt style={{ color: "var(--crt-brown-dim)" }}>{row.label}</dt>
                  <dd className="sm:text-right" style={{ color: "var(--crt-brown)" }}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          className="p-6 crt-border flex flex-col justify-center"
          style={{ background: "var(--crt-paper)" }}
        >
          <div className="text-xs tracking-widest glow-dim mb-8">$ ./open_mail_client.sh</div>
          <div
            className="glow mb-4"
            style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,7vw,4.5rem)" }}
          >
            LET&apos;S TALK
          </div>
          <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--crt-brown)" }}>
            Email is the direct contact channel for AI engineering opportunities, project collaboration, and research conversations. This site does not simulate form submissions.
          </p>
          <a
            href={mailtoHref}
            className="w-full py-3 text-center text-xs tracking-[0.3em] mb-4"
            style={{
              border: "1px solid var(--crt-brown)",
              color: "var(--crt-brown-bright)",
              background: "color-mix(in srgb, var(--crt-brown) 7%, transparent)",
            }}
          >
            [ EMAIL PHAT ]
          </a>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {githubLink && (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-center text-xs tracking-widest"
                style={{ border: "1px solid var(--crt-border-col)" }}
              >
                GITHUB ▶
              </a>
            )}
            {linkedinLink && (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noreferrer"
                className="py-3 text-center text-xs tracking-widest"
                style={{ border: "1px solid var(--crt-border-col)" }}
              >
                LINKEDIN ▶
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
