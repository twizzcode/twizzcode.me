import { db } from "@/lib/db"
import { analyticsWebsites } from "@/lib/db/site-schema"
import { eq } from "drizzle-orm"

const CACHE_SECONDS = 3600
const ANALYTICS_SCOPE = "https://www.googleapis.com/auth/analytics.readonly"

export type AnalyticsWebsite = typeof analyticsWebsites.$inferSelect

export type GoogleAnalyticsData = {
  metrics: { label: string; value: number }[]
  chart: { month: string; pageViews: number; sessions: number }[]
}

type AccessToken = { value: string; expiresAt: number }
type ReportRow = {
  dimensionValues?: { value?: string }[]
  metricValues?: { value?: string }[]
}
type Report = {
  rows?: ReportRow[]
  totals?: { metricValues?: { value?: string }[] }[]
}

let accessToken: AccessToken | null = null

function base64Url(value: string | ArrayBuffer) {
  const buffer =
    typeof value === "string" ? Buffer.from(value) : Buffer.from(value)
  return buffer
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "")
}

function analyticsCredentials() {
  const email = process.env.GOOGLE_ANALYTICS_CLIENT_EMAIL?.trim()
  const privateKey = process.env.GOOGLE_ANALYTICS_PRIVATE_KEY?.replace(
    /\\n/g,
    "\n"
  ).trim()
  return email && privateKey ? { email, privateKey } : null
}

function pemBytes(pem: string) {
  const value = pem
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s/g, "")
  return Buffer.from(value, "base64")
}

async function getGoogleAccessToken() {
  if (accessToken && accessToken.expiresAt > Date.now() + 60_000) {
    return accessToken.value
  }

  const credentials = analyticsCredentials()
  if (!credentials) return null

  const now = Math.floor(Date.now() / 1000)
  const unsignedToken = `${base64Url(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  )}.${base64Url(
    JSON.stringify({
      iss: credentials.email,
      scope: ANALYTICS_SCOPE,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  )}`
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemBytes(credentials.privateKey),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  )
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsignedToken)
  )
  const assertion = `${unsignedToken}.${base64Url(signature)}`
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  })
  if (!response.ok) return null

  const result = (await response.json()) as {
    access_token?: string
    expires_in?: number
  }
  if (!result.access_token) return null
  accessToken = {
    value: result.access_token,
    expiresAt: Date.now() + (result.expires_in ?? 3600) * 1000,
  }
  return accessToken.value
}

async function googleFetch<T>(
  url: string,
  init?: RequestInit
): Promise<T | null> {
  try {
    const token = await getGoogleAccessToken()
    if (!token) return null
    const response = await fetch(url, {
      signal: AbortSignal.timeout(8_000),
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
      next:
        init?.cache === "no-store" ? undefined : { revalidate: CACHE_SECONDS },
    })
    return response.ok ? ((await response.json()) as T) : null
  } catch {
    return null
  }
}

export function extractMeasurementId(value: string) {
  return value.match(/\bG-[A-Z0-9]+\b/i)?.[0].toUpperCase() ?? null
}

export async function findGoogleAnalyticsProperty(measurementId: string) {
  type SummaryResponse = {
    accountSummaries?: {
      propertySummaries?: { property?: string; displayName?: string }[]
    }[]
    nextPageToken?: string
  }
  const properties: { propertyId: string; name: string }[] = []
  let pageToken = ""

  do {
    const params = new URLSearchParams({ pageSize: "200" })
    if (pageToken) params.set("pageToken", pageToken)
    const response = await googleFetch<SummaryResponse>(
      `https://analyticsadmin.googleapis.com/v1beta/accountSummaries?${params}`,
      { cache: "no-store" }
    )
    if (!response) return null
    for (const account of response.accountSummaries ?? []) {
      for (const property of account.propertySummaries ?? []) {
        const propertyId = property.property?.replace("properties/", "")
        if (propertyId) {
          properties.push({
            propertyId,
            name: property.displayName?.trim() || `Property ${propertyId}`,
          })
        }
      }
    }
    pageToken = response.nextPageToken ?? ""
  } while (pageToken)

  // ponytail: Scan streams in small batches; add persisted property mapping if account grows past hundreds of properties.
  for (let index = 0; index < properties.length; index += 10) {
    const batch = properties.slice(index, index + 10)
    const matches = await Promise.all(
      batch.map(async (property) => {
        const response = await googleFetch<{
          dataStreams?: { webStreamData?: { measurementId?: string } }[]
        }>(
          `https://analyticsadmin.googleapis.com/v1beta/properties/${property.propertyId}/dataStreams?pageSize=200`,
          { cache: "no-store" }
        )
        return response?.dataStreams?.some(
          (stream) =>
            stream.webStreamData?.measurementId?.toUpperCase() === measurementId
        )
          ? property
          : null
      })
    )
    const match = matches.find(Boolean)
    if (match) return match
  }
  return null
}

export async function getAnalyticsWebsites() {
  return db.select().from(analyticsWebsites).orderBy(analyticsWebsites.name)
}

export async function getTrackedAnalyticsWebsite() {
  const [website] = await db
    .select()
    .from(analyticsWebsites)
    .where(eq(analyticsWebsites.tracked, true))
    .limit(1)
  return website ?? null
}

function reportNumber(row: ReportRow, index: number) {
  const value = Number(row.metricValues?.[index]?.value)
  return Number.isFinite(value) ? value : 0
}

export function mergeGoogleAnalyticsReports(
  year: number,
  reports: { monthly: Report; countries: Report }[]
): GoogleAnalyticsData {
  const months = Array.from({ length: 12 }, (_, month) => ({
    month: new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", {
      month: "short",
      timeZone: "UTC",
    }),
    pageViews: 0,
    sessions: 0,
  }))
  const countries = new Set<string>()
  let pageViews = 0
  let users = 0
  let sessions = 0
  let events = 0

  for (const report of reports) {
    for (const row of report.monthly.rows ?? []) {
      const yearMonth = row.dimensionValues?.[0]?.value ?? ""
      const month = Number(yearMonth.slice(4, 6)) - 1
      const views = reportNumber(row, 0)
      const monthSessions = reportNumber(row, 2)
      if (yearMonth.startsWith(String(year)) && months[month]) {
        months[month].pageViews += views
        months[month].sessions += monthSessions
      }
    }
    const totals = report.monthly.totals?.[0]
    pageViews += Number(totals?.metricValues?.[0]?.value) || 0
    users += Number(totals?.metricValues?.[1]?.value) || 0
    sessions += Number(totals?.metricValues?.[2]?.value) || 0
    events += Number(totals?.metricValues?.[3]?.value) || 0
    for (const row of report.countries.rows ?? []) {
      const country = row.dimensionValues?.[0]?.value
      if (country && country !== "(not set)") countries.add(country)
    }
  }

  return {
    metrics: [
      { label: "Page Views", value: pageViews },
      { label: "Users", value: users },
      { label: "Sessions", value: sessions },
      { label: "Countries", value: countries.size },
      { label: "Events", value: events },
    ],
    chart: months,
  }
}

async function getPropertyReports(propertyId: string, year: number) {
  const response = await googleFetch<{ reports?: Report[] }>(
    `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:batchRunReports`,
    {
      method: "POST",
      body: JSON.stringify({
        requests: [
          {
            dateRanges: [
              { startDate: `${year}-01-01`, endDate: `${year}-12-31` },
            ],
            dimensions: [{ name: "yearMonth" }],
            metrics: [
              { name: "screenPageViews" },
              { name: "activeUsers" },
              { name: "sessions" },
              { name: "eventCount" },
            ],
            metricAggregations: ["TOTAL"],
            orderBys: [{ dimension: { dimensionName: "yearMonth" } }],
          },
          {
            dateRanges: [
              { startDate: `${year}-01-01`, endDate: `${year}-12-31` },
            ],
            dimensions: [{ name: "country" }],
            metrics: [{ name: "activeUsers" }],
            limit: "300",
          },
        ],
      }),
    }
  )
  return response?.reports?.length === 2
    ? { monthly: response.reports[0], countries: response.reports[1] }
    : null
}

export async function getGoogleAnalyticsData(
  year: number,
  websites: AnalyticsWebsite[]
) {
  const connected = websites.filter((website) => website.propertyId)
  if (!connected.length) return null
  const results = await Promise.all(
    connected.map((website) => getPropertyReports(website.propertyId!, year))
  )
  const reports = results.filter((report) => report !== null)
  return reports.length ? mergeGoogleAnalyticsReports(year, reports) : null
}
