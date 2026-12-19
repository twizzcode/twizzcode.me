const CACHE_SECONDS = 3600

export type GithubActivity = {
  contributions: { count: number; date: string; level: number }[]
  total: number
}

export type GithubProfile = {
  followers: number
  following: number
  repositories: number
}

export type WakaTimeData = {
  chart: { day: string; hours: number }[]
  average: string
  total: string
  allTime: string
  range: string
  updatedAt: string
}

function number(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : 0
}

function githubHeaders(token?: string) {
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2026-03-10",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export async function getGithubProfile(): Promise<GithubProfile | null> {
  const username = process.env.GITHUB_USERNAME?.trim() || "twizzcode"
  const token = process.env.GITHUB_TOKEN?.trim()
  try {
    if (token) {
      const authenticatedResponse = await fetch("https://api.github.com/user", {
        headers: githubHeaders(token),
        signal: AbortSignal.timeout(8_000),
        next: { revalidate: CACHE_SECONDS },
      })
      if (authenticatedResponse.ok) {
        const profile = (await authenticatedResponse.json()) as Record<
          string,
          unknown
        >
        if (
          typeof profile.login === "string" &&
          profile.login.toLowerCase() === username.toLowerCase()
        ) {
          return {
            followers: number(profile.followers),
            following: number(profile.following),
            repositories:
              number(profile.public_repos) +
              number(profile.total_private_repos),
          }
        }
      }
    }

    const publicResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      {
        headers: githubHeaders(token),
        signal: AbortSignal.timeout(8_000),
        next: { revalidate: CACHE_SECONDS },
      }
    )
    if (!publicResponse.ok) return null
    const profile = (await publicResponse.json()) as Record<string, unknown>
    return {
      followers: number(profile.followers),
      following: number(profile.following),
      repositories: number(profile.public_repos),
    }
  } catch {
    return null
  }
}

export async function getGithubActivity(
  year: number
): Promise<GithubActivity | null> {
  const username = process.env.GITHUB_USERNAME?.trim() || "twizzcode"
  const token = process.env.GITHUB_TOKEN?.trim()
  if (!token) return null

  const query = `
    query Contributions($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                contributionLevel
                date
              }
            }
          }
        }
      }
    }
  `
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        ...githubHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          login: username,
          from: `${year}-01-01T00:00:00Z`,
          to: `${year}-12-31T23:59:59Z`,
        },
      }),
      signal: AbortSignal.timeout(8_000),
      next: { revalidate: CACHE_SECONDS },
    })
    if (!response.ok) return null
    const payload = (await response.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions?: number
              weeks?: {
                contributionDays?: {
                  contributionCount?: number
                  contributionLevel?: string
                  date?: string
                }[]
              }[]
            }
          }
        }
      }
      errors?: unknown[]
    }
    if (payload.errors?.length) return null
    const calendar =
      payload.data?.user?.contributionsCollection?.contributionCalendar
    if (!calendar) return null
    const levels: Record<string, number> = {
      NONE: 0,
      FIRST_QUARTILE: 1,
      SECOND_QUARTILE: 2,
      THIRD_QUARTILE: 3,
      FOURTH_QUARTILE: 4,
    }
    const contributions = (calendar.weeks ?? [])
      .flatMap((week) => week.contributionDays ?? [])
      .flatMap((day) =>
        typeof day.date === "string"
          ? [
              {
                count: number(day.contributionCount),
                date: day.date,
                level: levels[day.contributionLevel ?? "NONE"] ?? 0,
              },
            ]
          : []
      )
      .sort((a, b) => a.date.localeCompare(b.date))

    return { contributions, total: number(calendar.totalContributions) }
  } catch {
    return null
  }
}

function formatDateRange(start: string, end: string) {
  const format = (value: string) =>
    new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
  return `${format(start)} – ${format(end)}`
}

export async function getWakaTimeData(): Promise<WakaTimeData | null> {
  const token = process.env.WAKATIME_ACCESS_TOKEN?.trim()
  if (!token) return null

  const end = new Date()
  const start = new Date(end)
  start.setUTCDate(end.getUTCDate() - 6)
  const startDate = start.toISOString().slice(0, 10)
  const endDate = end.toISOString().slice(0, 10)
  const params = new URLSearchParams({
    start: startDate,
    end: endDate,
    timezone: process.env.ANALYTICS_TIMEZONE?.trim() || "Asia/Jakarta",
  })
  const headers = { Authorization: `Bearer ${token}` }

  try {
    const [summariesResponse, allTimeResponse] = await Promise.all([
      fetch(`https://wakatime.com/api/v1/users/current/summaries?${params}`, {
        headers,
        signal: AbortSignal.timeout(8_000),
        next: { revalidate: CACHE_SECONDS },
      }),
      fetch("https://wakatime.com/api/v1/users/current/all_time_since_today", {
        headers,
        signal: AbortSignal.timeout(8_000),
        next: { revalidate: CACHE_SECONDS },
      }),
    ])
    if (!summariesResponse.ok || !allTimeResponse.ok) return null
    const summaries = (await summariesResponse.json()) as {
      data?: {
        grand_total?: { total_seconds?: number }
        range?: { date?: string }
      }[]
      cumulative_total?: { text?: string }
      daily_average?: { text?: string }
    }
    const allTime = (await allTimeResponse.json()) as {
      data?: { text?: string }
    }
    const chart = (summaries.data ?? []).flatMap((day) => {
      const date = day.range?.date
      if (!date) return []
      return [
        {
          day: new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "UTC",
          }),
          hours: Number(
            (number(day.grand_total?.total_seconds) / 3600).toFixed(2)
          ),
        },
      ]
    })

    return {
      chart,
      average: summaries.daily_average?.text || "0 mins",
      total: summaries.cumulative_total?.text || "0 mins",
      allTime: allTime.data?.text || "0 mins",
      range: formatDateRange(startDate, endDate),
      updatedAt: end.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }),
    }
  } catch {
    return null
  }
}
