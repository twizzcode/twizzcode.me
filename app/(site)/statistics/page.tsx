import type { Metadata } from "next"
import { Suspense } from "react"

import PageSpotlight from "@/components/page-spotlight"
import { AnalyticsChart } from "@/components/shared/analytics-chart"
import { WakaTimeChart } from "@/components/shared/wakatime-chart"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  IconBrandGithubFilled,
  IconChartAreaFilled,
  IconChevronDown,
  IconHourglassFilled,
} from "@tabler/icons-react"
import Link from "@/components/navigation-link"
import { createPageMetadata } from "@/lib/seo"
import {
  getAnalyticsWebsites,
  getGoogleAnalyticsData,
} from "@/lib/google-analytics"
import {
  getGithubActivity,
  getGithubProfile,
  getWakaTimeData,
} from "@/lib/statistics"

export const metadata: Metadata = createPageMetadata({
  title: "Statistics",
  description:
    "Explore Muhammad Yafi' Taqiyuddin's coding activity, GitHub contributions, and development statistics.",
  path: "/statistics",
})

const activityColors =
  "bg-muted ring-1 ring-foreground/5 data-[level='1']:bg-emerald-200 data-[level='2']:bg-emerald-400 data-[level='3']:bg-emerald-600 data-[level='4']:bg-emerald-800 dark:data-[level='1']:bg-emerald-900 dark:data-[level='2']:bg-emerald-700 dark:data-[level='3']:bg-emerald-500 dark:data-[level='4']:bg-emerald-300"

export default async function StatisticsPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; website?: string }>
}) {
  const currentYear = new Date().getFullYear()
  const params = await searchParams
  const requestedYear = Number(params.year)
  const year = [currentYear, currentYear - 1].includes(requestedYear)
    ? requestedYear
    : currentYear
  const websites = await getAnalyticsWebsites()
  const selectedWebsite = websites.find(
    (website) => website.id === params.website
  )
  const connectedWebsites = websites.filter((website) => website.propertyId)
  const analyticsWebsites = selectedWebsite
    ? [selectedWebsite]
    : connectedWebsites
  const websiteValue = selectedWebsite?.id ?? "all"
  const websiteLabel = selectedWebsite?.name ?? "All websites"
  const github = Promise.all([getGithubActivity(year), getGithubProfile()])
  const analytics = getGoogleAnalyticsData(year, analyticsWebsites)
  const wakaTime = getWakaTimeData()

  return (
    <div className="relative mx-auto -mt-12 flex w-full flex-col gap-4 pb-4">
      <PageSpotlight
        title="Statistics"
        description="A quick overview of activity, progress, and development metrics."
      />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-4">
              <h4 className="flex items-center gap-2 font-bold">
                <IconChartAreaFilled className="size-5" />
                Google Analytics
              </h4>
              <p className="text-muted-foreground">
                Traffic and engagement across connected GA4 properties.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-end gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" className="max-w-44 shrink-0" />
                  }
                >
                  <span className="truncate">{websiteLabel}</span>
                  <IconChevronDown className="ml-auto" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup value={websiteValue}>
                    <DropdownMenuLabel>Website</DropdownMenuLabel>
                    <DropdownMenuRadioItem
                      value="all"
                      closeOnClick
                      render={<Link href={`/statistics?year=${year}`} />}
                    >
                      All websites
                    </DropdownMenuRadioItem>
                    {websites.map((website) => (
                      <DropdownMenuRadioItem
                        key={website.id}
                        value={website.id}
                        closeOnClick
                        render={
                          <Link
                            href={`/statistics?year=${year}&website=${website.id}`}
                          />
                        }
                      >
                        {website.name}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" className="w-28 shrink-0" />
                  }
                >
                  {year}
                  <IconChevronDown className="ml-auto" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup value={String(year)}>
                    <DropdownMenuLabel>Year</DropdownMenuLabel>
                    {[currentYear, currentYear - 1].map((option) => (
                      <DropdownMenuRadioItem
                        key={option}
                        value={String(option)}
                        closeOnClick
                        render={
                          <Link
                            href={`/statistics?year=${option}${selectedWebsite ? `&website=${selectedWebsite.id}` : ""}`}
                          />
                        }
                      >
                        {option}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <Suspense fallback={<StatsLoading label="Google Analytics" />}>
            <AnalyticsMetrics data={analytics} />
          </Suspense>
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-4">
              <h4 className="flex items-center gap-2 font-bold">
                <IconBrandGithubFilled className="size-5" />
                My GitHub Activity
              </h4>
              <p className="text-muted-foreground">
                Open source contributions, repositories, and coding activity
                over the past year.
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" className="w-28 shrink-0" />}
              >
                {year}
                <IconChevronDown className="ml-auto" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuRadioGroup value={String(year)}>
                  <DropdownMenuLabel>Year</DropdownMenuLabel>
                  {[currentYear, currentYear - 1].map((option) => (
                    <DropdownMenuRadioItem
                      key={option}
                      value={String(option)}
                      closeOnClick
                      render={<Link href={`/statistics?year=${option}`} />}
                    >
                      {option}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Suspense fallback={<StatsLoading label="GitHub activity" />}>
            <GitHubMetrics year={year} github={github} />
          </Suspense>
        </div>
      </section>

      <Separator className="my-8" />

      <section>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-4">
              <h4 className="flex items-center gap-2 font-bold">
                <IconHourglassFilled className="size-5" />
                WakaTime Stats
              </h4>
              <p className="text-muted-foreground">
                Coding activity over the past 7 days.
              </p>
            </div>
          </div>
          <Suspense fallback={<StatsLoading label="WakaTime" />}>
            <CodingMetrics data={wakaTime} />
          </Suspense>
        </div>
      </section>
    </div>
  )
}

async function GitHubMetrics({
  year,
  github,
}: {
  year: number
  github: Promise<
    [
      Awaited<ReturnType<typeof getGithubActivity>>,
      Awaited<ReturnType<typeof getGithubProfile>>,
    ]
  >
}) {
  const [githubActivity, profile] = await github
  const contributions = githubActivity?.contributions ?? []
  const total = githubActivity?.total ?? 0
  const today = new Date().toISOString().slice(0, 10)
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setUTCDate(now.getUTCDate() - now.getUTCDay())
  const weekStartDate = weekStart.toISOString().slice(0, 10)
  const thisWeek = contributions
    .filter((day) => day.date >= weekStartDate && day.date <= today)
    .reduce((sum, day) => sum + day.count, 0)
  const bestDay = Math.max(0, ...contributions.map((day) => day.count))
  const elapsedDays = contributions.filter((day) => day.date <= today).length
  const dailyAverage = elapsedDays ? Math.round(total / elapsedDays) : 0
  const primaryStats = [
    { label: "Followers", value: profile?.followers },
    { label: "Following", value: profile?.following },
    { label: "Repositories", value: profile?.repositories },
  ]
  const activityStats = [
    { label: "Contributions", value: total },
    { label: "This Week", value: thisWeek },
    { label: "Best Day", value: bestDay },
  ]

  const firstDate = contributions[0]?.date
  const firstDay = firstDate ? new Date(`${firstDate}T00:00:00`).getDay() : 0
  const monthLabels = contributions.flatMap((day, index) => {
    const date = new Date(`${day.date}T00:00:00`)
    if (date.getDate() > 7 || date.getDay() !== 0) return []

    return [
      {
        name: date.toLocaleDateString("en-US", { month: "short" }),
        column: Math.floor((index + firstDay) / 7) + 1,
      },
    ]
  })

  return (
    <>
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {primaryStats.map((stat) => (
            <Card
              key={stat.label}
              className="items-center gap-1 rounded-lg p-4 text-center"
            >
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-medium text-foreground">
                {stat.value?.toLocaleString() ?? "Unavailable"}
              </p>
            </Card>
          ))}
        </div>

        {githubActivity && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {activityStats.map((stat) => (
              <Card
                key={stat.label}
                className="items-center gap-1 rounded p-4 text-center"
              >
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-medium text-foreground">
                  {stat.value.toLocaleString()}
                </p>
              </Card>
            ))}
            <Card className="items-center gap-1 p-4 text-center">
              <p className="text-sm text-muted-foreground">Daily Avg</p>
              <p className="text-2xl font-medium text-foreground">
                {dailyAverage.toLocaleString()}
                <span className="ml-1 text-sm font-normal text-muted-foreground">
                  / day
                </span>
              </p>
            </Card>
          </div>
        )}
      </div>

      <div className="flex items-start gap-4">
        {contributions.length > 0 ? (
          <div className="min-w-0 flex-1 overflow-x-auto pb-2">
            <div className="w-full min-w-[46rem]">
              <div className="relative mb-2 h-4 text-xs text-muted-foreground">
                {monthLabels.map((month) => (
                  <span
                    key={`${month.name}-${month.column}`}
                    className="absolute"
                    style={{ left: `${((month.column - 1) / 53) * 100}%` }}
                  >
                    {month.name}
                  </span>
                ))}
              </div>
              <div
                className="grid w-full auto-cols-fr grid-flow-col grid-rows-7 gap-1"
                role="img"
                aria-label={`${total.toLocaleString()} GitHub contributions in ${year}`}
              >
                {Array.from({ length: firstDay }).map((_, index) => (
                  <span
                    key={`empty-${index}`}
                    className="aspect-square w-full"
                  />
                ))}
                {contributions.map((day) => {
                  const future = day.date > today

                  return (
                    <span
                      key={day.date}
                      title={
                        future
                          ? undefined
                          : `${day.count.toLocaleString()} ${day.count === 1 ? "contribution" : "contributions"} on ${new Date(`${day.date}T00:00:00`).toLocaleDateString("en-US", { dateStyle: "long" })}`
                      }
                      className={`aspect-square w-full rounded-[2px] data-[future=true]:invisible ${activityColors}`}
                      data-future={future}
                      data-level={day.level}
                    />
                  )
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 text-xs text-muted-foreground">
                <span>{total.toLocaleString()} contributions</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`size-2.5 rounded-[2px] ${activityColors}`}
                      data-level={level}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="min-w-0 flex-1 text-sm text-muted-foreground">
            GitHub activity is temporarily unavailable.
          </p>
        )}
      </div>
    </>
  )
}

function StatsLoading({ label }: { label: string }) {
  return (
    <p
      role="status"
      className="rounded-xl border p-6 text-sm text-muted-foreground"
    >
      Loading {label}…
    </p>
  )
}

async function AnalyticsMetrics({
  data,
}: {
  data: ReturnType<typeof getGoogleAnalyticsData>
}) {
  return <AnalyticsChart data={await data} />
}

async function CodingMetrics({
  data,
}: {
  data: ReturnType<typeof getWakaTimeData>
}) {
  return <WakaTimeChart data={await data} />
}
