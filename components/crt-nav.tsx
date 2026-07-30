"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Apple,
  Award,
  BatteryMedium,
  BriefcaseBusiness,
  CircleUserRound,
  Cpu,
  FlaskConical,
  FolderKanban,
  Grid2X2,
  House,
  Mail,
  Minus,
  Search,
  Square,
  Volume2,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react"

import { profile } from "@/data/portfolio"
import { useTheme } from "@/lib/theme-context"

interface NavItem {
  readonly label: string
  readonly href: string
  readonly icon: LucideIcon
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/#home", icon: House },
  { label: "About", href: "/#about", icon: CircleUserRound },
  { label: "Projects", href: "/#projects", icon: FolderKanban },
  { label: "Experience", href: "/#experience", icon: BriefcaseBusiness },
  { label: "Research", href: "/#research", icon: FlaskConical },
  { label: "Credentials", href: "/#credentials", icon: Award },
  { label: "Contact", href: "/#contact", icon: Mail },
]

interface NavItemState {
  readonly href: string
  readonly isActive: boolean
  readonly ariaCurrent: "page" | "location" | undefined
}

function getNavItemState(item: NavItem, activeHref: string): NavItemState {
  const isCredentialsPage = activeHref === "/credentials" && item.label === "Credentials"
  const href = isCredentialsPage ? "/credentials" : item.href
  const isActive = activeHref === href

  return {
    href,
    isActive,
    ariaCurrent: isActive ? (isCredentialsPage ? "page" : "location") : undefined,
  }
}

function useActiveSection() {
  const pathname = usePathname()
  const [activeHref, setActiveHref] = useState(
    pathname === "/credentials" ? "/credentials" : "/#home",
  )

  useEffect(() => {
    if (pathname === "/credentials") return

    const sections = NAV_ITEMS.map((item) => {
      const sectionId = item.href.split("#")[1]
      return sectionId ? document.getElementById(sectionId) : null
    }).filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visibleEntry) setActiveHref(`/#${visibleEntry.target.id}`)
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0.05, 0.2, 0.45] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

  return { activeHref, setActiveHref }
}

function useSystemClock() {
  const [clock, setClock] = useState({ time: "--:--", date: "--/--/----", mac: "--- --:--" })

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      setClock({
        time: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
        date: now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),
        mac: now.toLocaleString("en-US", {
          weekday: "short",
          hour: "numeric",
          minute: "2-digit",
        }),
      })
    }

    updateClock()
    const intervalId = window.setInterval(updateClock, 30_000)
    return () => window.clearInterval(intervalId)
  }, [])

  return clock
}

function useHideOnScroll() {
  const [isHidden, setIsHidden] = useState(false)
  const previousScrollY = useRef(0)

  useEffect(() => {
    previousScrollY.current = Math.max(window.scrollY, 0)
    let animationFrameId: number | null = null

    const updateVisibility = () => {
      const currentScrollY = Math.max(window.scrollY, 0)
      const scrollDelta = currentScrollY - previousScrollY.current

      if (currentScrollY <= 16) {
        setIsHidden(false)
        previousScrollY.current = currentScrollY
      } else if (Math.abs(scrollDelta) >= 8) {
        setIsHidden(scrollDelta > 0 && currentScrollY > 48)
        previousScrollY.current = currentScrollY
      }

      animationFrameId = null
    }

    const handleScroll = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(updateVisibility)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return isHidden
}

function WindowsNav() {
  const { activeHref, setActiveHref } = useActiveSection()
  const clock = useSystemClock()

  return (
    <nav className="windows-shell" aria-label="Windows portfolio navigation">
      <div className="windows-titlebar">
        <Link href="/#home" className="windows-titlebar-brand">
          <span className="windows-app-icon" aria-hidden="true">
            <Cpu size={14} strokeWidth={1.8} />
          </span>
          <span>Phat Portfolio</span>
        </Link>
        <span className="windows-titlebar-context">
          {profile.displayName} · {profile.primaryRole}
        </span>
        <div className="windows-caption-controls" aria-hidden="true">
          <span><Minus size={14} /></span>
          <span><Square size={10} /></span>
          <span className="windows-caption-close"><X size={14} /></span>
        </div>
      </div>

      <div className="windows-taskbar">
        <div className="windows-taskbar-center">
          <Link
            href="/#home"
            className="windows-taskbar-item windows-start-button"
            data-active={activeHref === "/#home"}
            onClick={() => setActiveHref("/#home")}
            aria-label="Home"
            aria-current={activeHref === "/#home" ? "location" : undefined}
            title="Home"
          >
            <Grid2X2 size={21} strokeWidth={1.7} aria-hidden="true" />
          </Link>
          {NAV_ITEMS.slice(1).map((item) => {
            const Icon = item.icon
            const { href, isActive, ariaCurrent } = getNavItemState(item, activeHref)

            return (
              <a
                key={item.href}
                href={href}
                className="windows-taskbar-item"
                data-active={isActive}
                onClick={() => setActiveHref(href)}
                aria-label={item.label}
                aria-current={ariaCurrent}
                title={item.label}
              >
                <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
              </a>
            )
          })}
        </div>

        <div className="windows-system-tray" aria-label="System status">
          <span className="windows-tray-icons" aria-hidden="true">
            <Wifi size={14} />
            <Volume2 size={14} />
            <BatteryMedium size={16} />
          </span>
          <time>
            <span>{clock.time}</span>
            <span>{clock.date}</span>
          </time>
        </div>
      </div>
    </nav>
  )
}

function MacNav() {
  const { activeHref, setActiveHref } = useActiveSection()
  const clock = useSystemClock()
  const isToolbarHidden = useHideOnScroll()

  return (
    <nav className="mac-shell" aria-label="macOS portfolio navigation">
      <div className="mac-menu-bar">
        <div className="mac-menu-left">
          <Apple className="mac-apple-mark" size={15} fill="currentColor" aria-hidden="true" />
          <strong>Phat Portfolio</strong>
          <span className="mac-menu-item">File</span>
          <span className="mac-menu-item">View</span>
          <span className="mac-menu-item">Navigate</span>
          <span className="mac-menu-item">Window</span>
          <span className="mac-menu-item">Help</span>
        </div>
        <div className="mac-status-area" aria-label="System status">
          <Search size={14} aria-hidden="true" />
          <Wifi size={15} aria-hidden="true" />
          <BatteryMedium size={17} aria-hidden="true" />
          <time>{clock.mac}</time>
        </div>
      </div>

      <div
        className="mac-toolbar-scroll-layer"
        data-scroll-hidden={isToolbarHidden}
        aria-hidden={isToolbarHidden}
        inert={isToolbarHidden ? true : undefined}
      >
        <div className="mac-window-toolbar">
          <div className="mac-traffic-lights" aria-hidden="true">
            <span className="mac-close" />
            <span className="mac-minimize" />
            <span className="mac-zoom" />
          </div>
          <Link href="/#home" className="mac-window-title">
            <span className="mac-document-icon" aria-hidden="true">
              <Cpu size={17} strokeWidth={1.7} />
            </span>
            <span>
              <strong>Applied AI Workspace</strong>
              <small>{profile.displayName}</small>
            </span>
          </Link>
          <span className="mac-availability">
            <span aria-hidden="true" /> Available
          </span>
        </div>
      </div>

      <div className="mac-dock" aria-label="Portfolio sections">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const { href, isActive, ariaCurrent } = getNavItemState(item, activeHref)

          return (
            <a
              key={item.href}
              href={href}
              className="mac-dock-item"
              data-active={isActive}
              onClick={() => setActiveHref(href)}
              aria-label={item.label}
              aria-current={ariaCurrent}
              title={item.label}
            >
              <span className="mac-dock-icon">
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="mac-dock-dot" aria-hidden="true" />
            </a>
          )
        })}
      </div>
    </nav>
  )
}

function CRTNavInner() {
  const { activeHref, setActiveHref } = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 font-mono"
      style={{ borderBottom: "1px solid var(--crt-border-col)" }}
    >
      <div
        className="flex items-center justify-between px-6 py-3"
        style={{ background: "rgba(245,237,224,0.96)", backdropFilter: "blur(2px)" }}
      >
        <Link
          href="/#home"
          className="flex items-center gap-3 glow"
          style={{ fontFamily: "VT323, monospace", fontSize: "1.6rem" }}
        >
          <span style={{ color: "var(--crt-brown-bright)" }}>▶</span>
          PHAT_NGUYEN
        </Link>

        <div className="hidden md:flex items-center gap-4 text-xs tracking-widest">
          {NAV_ITEMS.map((item) => {
            const { href, isActive, ariaCurrent } = getNavItemState(item, activeHref)
            return (
              <a
                key={item.href}
                href={href}
                onClick={() => setActiveHref(href)}
                className="transition-all duration-100"
                aria-current={ariaCurrent}
                style={{
                  color: isActive ? "var(--crt-brown-bright)" : "var(--crt-brown-dim)",
                  textShadow: isActive ? "var(--crt-glow-sm)" : "none",
                }}
              >
                {isActive ? `[ ${item.label.toUpperCase()} ]` : item.label.toUpperCase()}
              </a>
            )
          })}
        </div>

        <div className="hidden xl:flex items-center gap-2 text-xs" style={{ color: "var(--crt-brown-dim)" }}>
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{
              background: "var(--crt-amber)",
              boxShadow: "0 0 6px var(--crt-amber)",
              animation: "blink 2s step-start infinite",
            }}
          />
          ONLINE
        </div>

        <button
          type="button"
          className="md:hidden text-xs tracking-widest glow-sm"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          style={{ color: "var(--crt-brown)" }}
        >
          {menuOpen ? "[ CLOSE ]" : "[ MENU ]"}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden px-6 py-4 space-y-3 text-sm tracking-widest"
          style={{ background: "rgba(245,237,224,0.99)", borderTop: "1px solid var(--crt-border-col)" }}
        >
          {NAV_ITEMS.map((item) => {
            const { href, isActive, ariaCurrent } = getNavItemState(item, activeHref)

            return (
              <a
                key={item.href}
                href={href}
                onClick={() => {
                  setActiveHref(href)
                  setMenuOpen(false)
                }}
                className="block"
                aria-current={ariaCurrent}
                style={{
                  color: isActive
                    ? "var(--crt-brown-bright)"
                    : "var(--crt-brown-dim)",
                }}
              >
                {">"} {item.label.toUpperCase()}
              </a>
            )
          })}
        </div>
      )}
    </nav>
  )
}

export function CRTNav() {
  const { theme } = useTheme()
  if (theme === "windows") return <WindowsNav />
  if (theme === "macos") return <MacNav />
  return <CRTNavInner />
}
