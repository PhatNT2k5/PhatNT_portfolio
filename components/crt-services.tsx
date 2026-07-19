"use client"

import { skillGroups } from "@/data/portfolio"
import type { SkillGroup } from "@/types/portfolio"

const SKILL_ICONS = ["◉", "▓", "◈", "▶", "◆", "◐"] as const
const technicalGroups = skillGroups.slice(0, 6)
const collaborationGroup = skillGroups[6]

export function CRTServices() {
  return (
    <section id="skills" className="px-6 py-8 md:py-10 max-w-6xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2
          className="glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "clamp(2.5rem,6vw,4.5rem)" }}
        >
          SKILLS.EXE
        </h2>
        <div className="text-xs glow-dim tracking-widest mt-1">
          CAPABILITIES AND VERIFIED TOOLING — NO PERCENTAGE BARS
        </div>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
        style={{ border: "1px solid var(--crt-border-col)" }}
      >
        {technicalGroups.map((skillGroup, index) => (
          <SkillCard
            key={skillGroup.id}
            skillGroup={skillGroup}
            icon={SKILL_ICONS[index]}
            index={index + 1}
          />
        ))}
      </div>

      {collaborationGroup && (
        <div
          className="mt-6 p-6 crt-border flex flex-col lg:flex-row lg:items-center gap-5"
          style={{ background: "var(--crt-paper)" }}
        >
          <div className="lg:w-64 shrink-0">
            <div className="text-xs glow-dim tracking-widest mb-1">[07] WORKING MODE</div>
            <h3
              className="glow-sm tracking-wider"
              style={{ fontFamily: "VT323, monospace", fontSize: "1.4rem" }}
            >
              {collaborationGroup.title.toUpperCase()}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {collaborationGroup.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-1"
                style={{ border: "1px solid var(--crt-border-col)", color: "var(--crt-brown)" }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

interface SkillCardProps {
  readonly skillGroup: SkillGroup
  readonly icon: string
  readonly index: number
}

function SkillCard({ skillGroup, icon, index }: SkillCardProps) {
  return (
    <article
      className="crt-hover-panel p-6 group transition-all duration-150"
      style={{
        background: "var(--crt-paper)",
        border: "1px solid var(--crt-border-col)",
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="text-3xl glow-sm group-hover:glow"
          style={{ color: "var(--crt-brown-bright)", fontFamily: "VT323, monospace" }}
          aria-hidden="true"
        >
          {icon}
        </div>
        <span className="text-xs" style={{ color: "var(--crt-brown-dim)" }}>
          [{String(index).padStart(2, "0")}]
        </span>
      </div>
      <h3
        className="text-lg mb-3 glow-sm group-hover:glow tracking-wider"
        style={{ fontFamily: "VT323, monospace", color: "var(--crt-brown-bright)" }}
      >
        {skillGroup.title.toUpperCase()}
      </h3>
      <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--crt-brown)" }}>
        {skillGroup.skills.join(" · ")}
      </p>
      <div
        className="text-xs tracking-widest pt-3"
        style={{ color: "var(--crt-brown-dim)", borderTop: "1px solid var(--crt-border-col)" }}
      >
        STACK: {skillGroup.skills.slice(0, 3).join(" + ").toUpperCase()}
      </div>
    </article>
  )
}
