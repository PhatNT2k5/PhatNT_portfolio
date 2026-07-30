"use client"

import { useMemo, useState } from "react"

import type { Credential } from "@/types/portfolio"

type PublicCredential = Pick<
  Credential,
  | "id"
  | "title"
  | "displayTitle"
  | "issuer"
  | "issued"
  | "type"
  | "credentialUrl"
  | "category"
>

interface CredentialsBrowserProps {
  credentials: readonly PublicCredential[]
}

type SortDirection = "newest" | "oldest"
type TypeFilter = Credential["type"] | "all"

const MONTHS: Readonly<Record<string, number>> = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
}

const controlStyle = {
  background: "var(--crt-paper)",
  border: "1px solid var(--crt-border-col)",
  color: "var(--crt-brown-bright)",
} as const

function getIssuedTimestamp(issued: string): number {
  const match = /^(\w+)\s+(\d{4})$/.exec(issued)
  if (!match) return Number.NEGATIVE_INFINITY

  const month = MONTHS[match[1]]
  const year = Number(match[2])

  return month === undefined || !Number.isInteger(year)
    ? Number.NEGATIVE_INFINITY
    : Date.UTC(year, month, 1)
}

function getIssuedDateTime(issued: string): string | undefined {
  const timestamp = getIssuedTimestamp(issued)

  return Number.isFinite(timestamp)
    ? new Date(timestamp).toISOString().slice(0, 7)
    : undefined
}

function formatType(type: Credential["type"]): string {
  return type === "specialization" ? "Specialization" : "Course"
}

export function CredentialsBrowser({
  credentials,
}: Readonly<CredentialsBrowserProps>) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [type, setType] = useState<TypeFilter>("all")
  const [sortDirection, setSortDirection] = useState<SortDirection>("newest")

  const categories = useMemo(
    () =>
      Array.from(new Set(credentials.map((credential) => credential.category))).sort(
        (left, right) => left.localeCompare(right),
      ),
    [credentials],
  )

  const filteredCredentials = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("en")

    return credentials
      .filter((credential) => {
        const matchesQuery =
          normalizedQuery.length === 0 ||
          credential.title.toLocaleLowerCase("en").includes(normalizedQuery) ||
          credential.displayTitle.toLocaleLowerCase("en").includes(normalizedQuery) ||
          credential.issuer.toLocaleLowerCase("en").includes(normalizedQuery)
        const matchesCategory =
          category === "all" || credential.category === category
        const matchesType = type === "all" || credential.type === type

        return matchesQuery && matchesCategory && matchesType
      })
      .sort((left, right) => {
        const dateDifference =
          getIssuedTimestamp(left.issued) - getIssuedTimestamp(right.issued)
        const sortedDateDifference =
          sortDirection === "newest" ? -dateDifference : dateDifference

        return sortedDateDifference || left.title.localeCompare(right.title)
      })
  }, [category, credentials, query, sortDirection, type])

  const hasActiveFilters =
    query.trim().length > 0 || category !== "all" || type !== "all"

  const resetFilters = () => {
    setQuery("")
    setCategory("all")
    setType("all")
  }

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24" aria-labelledby="archive-results">
      <div className="crt-border mb-8 p-4 md:p-5" style={{ background: "var(--crt-paper)" }}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <label className="block md:col-span-1" htmlFor="credential-search">
            <span className="mb-2 block text-xs tracking-[0.16em] glow-dim">
              SEARCH TITLE / ISSUER
            </span>
            <input
              id="credential-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. IBM or MLOps"
              className="w-full px-3 py-2.5 text-sm outline-none focus-visible:ring-1"
              style={controlStyle}
            />
          </label>

          <label className="block" htmlFor="credential-category">
            <span className="mb-2 block text-xs tracking-[0.16em] glow-dim">
              CATEGORY
            </span>
            <select
              id="credential-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full px-3 py-2.5 text-sm outline-none focus-visible:ring-1"
              style={controlStyle}
            >
              <option value="all">All categories</option>
              {categories.map((categoryName) => (
                <option key={categoryName} value={categoryName}>
                  {categoryName}
                </option>
              ))}
            </select>
          </label>

          <label className="block" htmlFor="credential-type">
            <span className="mb-2 block text-xs tracking-[0.16em] glow-dim">
              TYPE
            </span>
            <select
              id="credential-type"
              value={type}
              onChange={(event) => setType(event.target.value as TypeFilter)}
              className="w-full px-3 py-2.5 text-sm outline-none focus-visible:ring-1"
              style={controlStyle}
            >
              <option value="all">All types</option>
              <option value="course">Course</option>
              <option value="specialization">Specialization</option>
            </select>
          </label>

          <label className="block" htmlFor="credential-sort">
            <span className="mb-2 block text-xs tracking-[0.16em] glow-dim">
              COMPLETION DATE
            </span>
            <select
              id="credential-sort"
              value={sortDirection}
              onChange={(event) =>
                setSortDirection(event.target.value as SortDirection)
              }
              className="w-full px-3 py-2.5 text-sm outline-none focus-visible:ring-1"
              style={controlStyle}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          id="archive-results"
          className="text-xs tracking-[0.18em]"
          style={{ color: "var(--crt-brown-dim)" }}
          aria-live="polite"
        >
          RESULTS: {filteredCredentials.length} / {credentials.length} RECORDS
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="w-fit px-3 py-1.5 text-xs tracking-[0.14em] outline-none hover:glow-sm focus-visible:ring-1"
            style={controlStyle}
          >
            [ RESET FILTERS ]
          </button>
        )}
      </div>

      {filteredCredentials.length > 0 ? (
        <div className="os-surface-grid grid grid-cols-1 gap-px md:grid-cols-2" style={{ background: "var(--crt-border-col)" }}>
          {filteredCredentials.map((credential) => (
            <a
              key={credential.id}
              href={credential.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${credential.title} from ${credential.issuer} in a new tab`}
              className="os-surface-card group flex min-h-56 flex-col p-5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset md:p-6"
              style={{ background: "var(--crt-paper)" }}
            >
              <div className="mb-5 flex items-start justify-between gap-4 text-xs tracking-[0.14em]">
                <span style={{ color: "var(--crt-brown-dim)" }}>
                  {credential.id.toUpperCase().replace("CREDENTIAL-", "CRED_")} · {formatType(credential.type).toUpperCase()}
                </span>
                <time
                  dateTime={getIssuedDateTime(credential.issued)}
                  className="shrink-0"
                  style={{ color: "var(--crt-brown-dim)" }}
                >
                  {credential.issued}
                </time>
              </div>

              <h2
                className="glow-sm mb-3 leading-tight"
                style={{
                  color: "var(--crt-brown-bright)",
                  fontFamily: "VT323, monospace",
                  fontSize: "1.55rem",
                }}
              >
                {credential.title}
              </h2>
              <p className="mb-5 text-sm" style={{ color: "var(--crt-brown)" }}>
                {credential.issuer}
              </p>

              <div className="mt-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <span
                  className="w-fit border px-2 py-1 text-xs"
                  style={{
                    borderColor: "var(--crt-border-col)",
                    color: "var(--crt-brown-dim)",
                  }}
                >
                  {credential.category}
                </span>
                <span className="text-xs tracking-[0.12em] transition-transform group-hover:translate-x-1">
                  VIEW PUBLIC CREDENTIAL -&gt;
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="crt-border px-6 py-16 text-center" style={{ background: "var(--crt-paper)" }}>
          <p
            className="mb-3 text-2xl glow-sm"
            style={{ fontFamily: "VT323, monospace" }}
          >
            NO MATCHING RECORDS
          </p>
          <p className="mb-6 text-sm" style={{ color: "var(--crt-brown-dim)" }}>
            Change the search term or clear the active filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 text-xs tracking-[0.14em] outline-none hover:glow-sm focus-visible:ring-1"
            style={controlStyle}
          >
            [ SHOW ALL CREDENTIALS ]
          </button>
        </div>
      )}
    </section>
  )
}
