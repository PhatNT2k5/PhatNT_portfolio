"use client"

import { projects } from "@/data/portfolio"
import type { PortfolioProject } from "@/types/portfolio"

export function CRTProjects() {
  return (
    <section id="projects" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          PROJECTS.BAT
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          {projects.length} PROJECTS.BAT 
        </div>
      </div>

      <ProjectGroup label="SELECTED PROJECTS" projects={projects} />

      <a
        href="https://github.com/PhatNT2k5"
        target="_blank"
        rel="noopener noreferrer"
        className="crt-hover-panel mt-px flex flex-col items-center justify-center p-10 group transition-all duration-150"
        style={{
          background: "var(--crt-paper)",
          border: "1px solid var(--crt-border-col)",
          minHeight: "180px",
        }}
      >
        <div
          className="text-2xl glow-sm group-hover:glow mb-3 tracking-widest"
          style={{ fontFamily: "VT323, monospace", color: "var(--crt-brown-bright)" }}
        >
          VIEW GITHUB PROFILE
        </div>
        <div className="text-xs tracking-widest" style={{ color: "var(--crt-brown-dim)" }}>
          github.com/PhatNT2k5
        </div>
        <div
          className="text-2xl mt-4 transition-transform duration-200 group-hover:translate-x-2"
          aria-hidden="true"
        >
          ▶
        </div>
      </a>
    </section>
  )
}

interface ProjectGroupProps {
  readonly label: string
  readonly projects: readonly PortfolioProject[]
}

function ProjectGroup({ label, projects: projectItems }: ProjectGroupProps) {
  return (
    <div>
      <div className="text-xs tracking-widest glow-dim mb-4">
        $ ls ./{label.toLowerCase().replaceAll(" ", "_")}
      </div>
      <div
        className="os-surface-grid grid grid-cols-1 md:grid-cols-2 gap-px"
        style={{ border: "1px solid var(--crt-border-col)" }}
      >
        {projectItems.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { readonly project: PortfolioProject }) {
  const metrics = project.metrics?.map((metric) => `${metric.label}: ${metric.value}`).join(" · ")
  const cardContent = (
    <ProjectCardContent
      project={project}
      metrics={metrics}
      hasRepository={Boolean(project.repository)}
    />
  )

  if (project.repository) {
    return (
      <a
        href={project.repository}
        target="_blank"
        rel="noopener noreferrer"
        className="project-card group relative overflow-hidden block"
        style={{ background: "var(--crt-paper)", border: "1px solid var(--crt-border-col)" }}
        aria-label={`Open ${project.title} repository`}
      >
        {cardContent}
      </a>
    )
  }

  return (
    <article
      tabIndex={0}
      className="project-card group relative overflow-hidden block"
      style={{ background: "var(--crt-paper)", border: "1px solid var(--crt-border-col)" }}
      aria-label={`${project.title} project details`}
    >
      {cardContent}
    </article>
  )
}

interface ProjectCardContentProps {
  readonly project: PortfolioProject
  readonly metrics?: string
  readonly hasRepository: boolean
}

function ProjectCardContent({ project, metrics, hasRepository }: ProjectCardContentProps) {
  return (
    <>
      <div
        className="relative w-full overflow-hidden flex items-center justify-center p-6"
        style={{
          aspectRatio: "4/3",
          background:
            "repeating-linear-gradient(0deg, var(--crt-paper), var(--crt-paper) 3px, color-mix(in srgb, var(--crt-brown) 7%, transparent) 3px, color-mix(in srgb, var(--crt-brown) 7%, transparent) 4px)",
        }}
      >
        <div
          className="project-preview-content text-center transition-transform duration-500"
          aria-hidden="true"
        >
          <div className="text-xs tracking-[0.25em] glow-dim mb-3">PROJECT_PREVIEW</div>
          <div
            className="glow-sm text-4xl sm:text-5xl leading-none"
            style={{ fontFamily: "VT323, monospace", color: "var(--crt-brown-bright)" }}
          >
            {project.title.toUpperCase()}
          </div>
          <div className="text-xs mt-4 tracking-widest" style={{ color: "var(--crt-brown-dim)" }}>
            {hasRepository ? "PUBLIC REPOSITORY AVAILABLE" : "CV PROJECT · LINK NOT PROVIDED"}
          </div>
        </div>

        <div
          className="project-description-overlay absolute inset-0 hidden md:flex flex-col justify-end p-5 transition-opacity duration-200 overflow-y-auto"
          style={{ background: "color-mix(in srgb, var(--crt-paper) 95%, transparent)" }}
        >
          <ProjectDetails project={project} metrics={metrics} />
        </div>
      </div>

      <div className="md:hidden p-5" style={{ borderTop: "1px solid var(--crt-border-col)" }}>
        <ProjectDetails project={project} metrics={metrics} />
      </div>

      <div
        className="flex items-center justify-between gap-4 px-5 py-4"
        style={{ borderTop: "1px solid var(--crt-border-col)" }}
      >
        <div className="min-w-0">
          <h3
            className="tracking-wider glow-sm truncate"
            style={{
              fontFamily: "VT323, monospace",
              fontSize: "1.3rem",
              color: "var(--crt-brown-bright)",
            }}
          >
            {project.title}
          </h3>
          <div className="text-xs mt-0.5" style={{ color: "var(--crt-brown-dim)" }}>
            {project.category}
          </div>
        </div>
        <div className="text-xs text-right shrink-0" style={{ color: "var(--crt-brown-dim)" }}>
          {project.status}
        </div>
      </div>
    </>
  )
}

interface ProjectDetailsProps {
  readonly project: PortfolioProject
  readonly metrics?: string
}

function ProjectDetails({ project, metrics }: ProjectDetailsProps) {
  return (
    <>
      <div className="text-xs tracking-widest mb-2" style={{ color: "var(--crt-brown-dim)" }}>
        {project.id} · {project.status.toUpperCase()}
        {project.period ? ` · ${project.period.toUpperCase()}` : ""}
      </div>
      <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--crt-brown)" }}>
        <span className="glow-sm">PURPOSE:</span> {project.purpose}
      </p>
      <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--crt-brown)" }}>
        <span className="glow-sm">SOLUTION:</span> {project.solution}
      </p>
      <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--crt-brown)" }}>
        <span className="glow-sm">ROLE:</span> {project.role}
      </p>
      <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--crt-brown)" }}>
        <span className="glow-sm">RESULT:</span> {metrics || project.result}
      </p>
      <div className="flex gap-2 flex-wrap">
        {project.technologies.slice(0, 7).map((technology) => (
          <span
            key={technology}
            className="text-xs px-2 py-0.5"
            style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown-dim)" }}
          >
            {technology}
          </span>
        ))}
      </div>
    </>
  )
}
