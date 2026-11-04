"use client"

import * as React from "react"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { IconChartBar, IconChartLine } from "@tabler/icons-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"
import type { GoogleAnalyticsData } from "@/lib/google-analytics"

const chartConfig = {
  pageViews: {
    label: "Page Views",
    color: "var(--foreground)",
  },
  sessions: {
    label: "Sessions",
    color: "var(--muted-foreground)",
  },
} satisfies ChartConfig

export function AnalyticsChart({ data }: { data: GoogleAnalyticsData | null }) {
  const [type, setType] = React.useState<"bar" | "line">("bar")

  if (!data) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        Google Analytics is not configured or temporarily unavailable.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {data.metrics.map((metric) => (
          <Card key={metric.label} className="gap-1 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="text-2xl font-semibold text-foreground">
              {metric.value.toLocaleString()}
            </p>
          </Card>
        ))}
      </div>

      <div>
        <div className="mb-2 flex justify-end gap-2">
          <Button
            size="icon-sm"
            variant={type === "bar" ? "secondary" : "outline"}
            aria-label="Show bar chart"
            aria-pressed={type === "bar"}
            onClick={() => setType("bar")}
          >
            <IconChartBar />
          </Button>
          <Button
            size="icon-sm"
            variant={type === "line" ? "secondary" : "outline"}
            aria-label="Show line chart"
            aria-pressed={type === "line"}
            onClick={() => setType("line")}
          >
            <IconChartLine />
          </Button>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-80 w-full"
          initialDimension={{ width: 720, height: 320 }}
        >
          {type === "bar" ? (
            <BarChart
              accessibilityLayer
              data={data.chart}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                width={42}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  value === 0 ? "0" : `${value / 1000}K`
                }
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="sessions"
                stackId="activity"
                fill="var(--color-sessions)"
                radius={[0, 0, 6, 6]}
              />
              <Bar
                dataKey="pageViews"
                stackId="activity"
                fill="var(--color-pageViews)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          ) : (
            <LineChart
              accessibilityLayer
              data={data.chart}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                width={42}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) =>
                  value === 0 ? "0" : `${value / 1000}K`
                }
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                type="monotone"
                dataKey="pageViews"
                stroke="var(--color-pageViews)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="sessions"
                stroke="var(--color-sessions)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          )}
        </ChartContainer>
      </div>
    </div>
  )
}
