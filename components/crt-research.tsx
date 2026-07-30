import { achievements, research } from "@/data/portfolio"
import type { Achievement } from "@/types/portfolio"

const achievementItems: readonly Achievement[] = achievements

export function CRTResearch() {
  const publication = research[0]

  return (
    <section id="research" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          RESEARCH.DB
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          RESEARCH AND RECOGNITION
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-12">
        <article className="p-6 crt-border" style={{ background: "var(--crt-paper)" }}>
          <div className="text-xs tracking-widest glow-dim mb-3">
            {publication.id} · {publication.role.toUpperCase()} · {publication.published.toUpperCase()}
          </div>
          <h3
            className="glow-sm leading-tight mb-5"
            style={{ fontFamily: "VT323, monospace", fontSize: "clamp(1.6rem,4vw,2.4rem)" }}
          >
            {publication.title}
          </h3>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--crt-brown)" }}>
            {publication.summary}
          </p>
          <dl className="os-surface-grid grid grid-cols-1 sm:grid-cols-2 gap-px text-xs mb-6" style={{ background: "var(--crt-border-col)" }}>
            {[
              ["PUBLISHER", publication.publisher],
              ["SERIES", publication.series],
              ["PAGES", publication.pages],
              ["DOI", publication.doi],
            ].map(([label, value]) => (
              <div key={label} className="os-surface-card p-3" style={{ background: "var(--crt-bg)" }}>
                <dt className="glow-dim mb-1">{label}</dt>
                <dd style={{ color: "var(--crt-brown)" }}>{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={publication.href}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-xs tracking-[0.2em] px-5 py-3"
            style={{ border: "1px solid var(--crt-brown)", color: "var(--crt-brown-bright)" }}
          >
            [ VIEW SPRINGER DOI ]
          </a>
        </article>

        <div>
          <div className="text-xs tracking-widest glow-dim mb-4">$ cat achievements.log</div>
          <div className="os-surface-grid grid" style={{ border: "1px solid var(--crt-border-col)" }}>
            {achievementItems.map((achievement) => {
              const content = (
                <>
                  <div
                    className="glow-sm mb-1"
                    style={{ fontFamily: "VT323, monospace", fontSize: "1.25rem" }}
                  >
                    {achievement.title}
                  </div>
                  <div className="text-xs" style={{ color: "var(--crt-brown-dim)" }}>
                    {achievement.period} · {achievement.evidenceStatus === "verified" ? "VERIFIED" : "PROOF PENDING"}
                  </div>
                </>
              )

              return achievement.href ? (
                <a
                  key={achievement.id}
                  href={achievement.href}
                  target="_blank"
                  rel="noreferrer"
                  className="os-surface-card block p-5"
                  style={{ background: "var(--crt-paper)", borderBottom: "1px solid var(--crt-border-col)" }}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={achievement.id}
                  className="os-surface-card p-5"
                  style={{ background: "var(--crt-paper)", borderBottom: "1px solid var(--crt-border-col)" }}
                >
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
