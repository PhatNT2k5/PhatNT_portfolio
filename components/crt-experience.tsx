import { education, experience } from "@/data/portfolio"

export function CRTExperience() {
  const internship = experience[0]
  const currentEducation = education[0]

  return (
    <section id="experience" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          EXPERIENCE.LOG
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          APPLIED AI EXPERIENCE + EDUCATION
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <article className="p-6 crt-border" style={{ background: "var(--crt-paper)" }}>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <div className="text-xs tracking-widest glow-dim mb-2">{internship.id}</div>
              <h3
                className="glow-sm"
                style={{ fontFamily: "VT323, monospace", fontSize: "1.6rem" }}
              >
                {internship.title.toUpperCase()}
              </h3>
              <div className="text-sm" style={{ color: "var(--crt-brown)" }}>
                {internship.organization}
              </div>
            </div>
            <div className="text-xs sm:text-right shrink-0" style={{ color: "var(--crt-brown-dim)" }}>
              {internship.period}
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--crt-brown)" }}>
            {internship.summary}
          </p>
          <ul className="space-y-2 text-xs leading-relaxed mb-6" style={{ color: "var(--crt-brown)" }}>
            {internship.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span style={{ color: "var(--crt-amber)" }} aria-hidden="true">▶</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: "1px solid var(--crt-border-col)" }}>
            {internship.technologies.map((technology) => (
              <span
                key={technology}
                className="text-xs px-2 py-1"
                style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown-dim)" }}
              >
                {technology}
              </span>
            ))}
          </div>
        </article>

        <article className="p-6 crt-border" style={{ background: "var(--crt-paper)" }}>
          <div className="text-xs tracking-widest glow-dim mb-2">{currentEducation.id}</div>
          <h3
            className="glow-sm mb-1"
            style={{ fontFamily: "VT323, monospace", fontSize: "1.6rem" }}
          >
            {currentEducation.institution.toUpperCase()}
          </h3>
          <div className="text-sm mb-6" style={{ color: "var(--crt-brown)" }}>
            {currentEducation.program} · {currentEducation.location}
          </div>

          <div className="crt-border p-5 mb-6" style={{ background: "var(--crt-bg)" }}>
            <div className="text-xs tracking-widest glow-dim mb-2">CURRENT GPA</div>
            <div className="glow" style={{ fontFamily: "VT323, monospace", fontSize: "3rem" }}>
              {currentEducation.gpa}
            </div>
          </div>

          <div className="text-xs tracking-widest glow-dim mb-3">FOCUS AREAS</div>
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
          <p className="text-xs mt-6" style={{ color: "var(--crt-brown-dim)" }}>
            Study dates and campus are intentionally omitted until verified.
          </p>
        </article>
      </div>
    </section>
  )
}
