import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Credential } from "@/types/portfolio"

export type PublicCredential = Pick<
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

const EXPECTED_CREDENTIAL_COUNT = 79
const CREDENTIALS_SOURCE_PATH = join(
  process.cwd(),
  "phat-portfolio-codex-context",
  "inputs",
  "phat-portfolio-data-v2.json",
)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function requireString(
  source: Record<string, unknown>,
  field: string,
  index: number,
): string {
  const value = source[field]

  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Credential ${index + 1} has an invalid ${field} field.`)
  }

  return value.trim()
}

function requireOrder(source: Record<string, unknown>, index: number): number {
  const value = source.order

  if (typeof value !== "number" || !Number.isInteger(value) || value < 1) {
    throw new Error(`Credential ${index + 1} has an invalid order field.`)
  }

  return value
}

function isCredentialType(value: string): value is Credential["type"] {
  return value === "course" || value === "specialization"
}

function requirePublicCourseraUrl(
  source: Record<string, unknown>,
  index: number,
): string {
  const credentialUrl = requireString(source, "credentialUrl", index)

  try {
    const url = new URL(credentialUrl)

    if (url.protocol !== "https:" || url.hostname !== "www.coursera.org") {
      throw new Error("Credential URL must use Coursera HTTPS.")
    }
  } catch (error: unknown) {
    const reason = error instanceof Error ? error.message : "Invalid URL."
    throw new Error(`Credential ${index + 1} has an invalid public URL: ${reason}`)
  }

  return credentialUrl
}

function toPublicCredential(source: unknown, index: number): PublicCredential {
  if (!isRecord(source)) {
    throw new Error(`Credential ${index + 1} is not a valid record.`)
  }

  const order = requireOrder(source, index)
  const type = requireString(source, "type", index)

  if (!isCredentialType(type)) {
    throw new Error(`Credential ${index + 1} has an unsupported type.`)
  }

  return Object.freeze({
    id: `credential-${String(order).padStart(3, "0")}`,
    title: requireString(source, "title", index),
    displayTitle: requireString(source, "displayTitle", index),
    issuer: requireString(source, "issuer", index),
    issued: requireString(source, "issued", index),
    type,
    credentialUrl: requirePublicCourseraUrl(source, index),
    category: requireString(source, "category", index),
  })
}

export function getPublicCredentials(): readonly PublicCredential[] {
  const rawData: unknown = JSON.parse(
    readFileSync(CREDENTIALS_SOURCE_PATH, "utf8"),
  )

  if (!isRecord(rawData) || !Array.isArray(rawData.certifications)) {
    throw new Error("Portfolio data does not contain a certifications array.")
  }

  const credentials = rawData.certifications.map(toPublicCredential)

  if (credentials.length !== EXPECTED_CREDENTIAL_COUNT) {
    throw new Error(
      `Expected ${EXPECTED_CREDENTIAL_COUNT} credentials, received ${credentials.length}.`,
    )
  }

  const uniqueIds = new Set(credentials.map((credential) => credential.id))
  if (uniqueIds.size !== credentials.length) {
    throw new Error("Credential order values must be unique.")
  }

  return Object.freeze(credentials)
}
