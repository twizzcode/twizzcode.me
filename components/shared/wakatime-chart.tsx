"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Card } from "@/components/ui/card"
import type { WakaTimeData } from "@/lib/statistics"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

const chartConfig = {
  hours: {
    label: "Coding Time",
    color: "var(--foreground)",
  },
} satisfies ChartConfig

export function WakaTimeChart({ data }: { data: WakaTimeData | null }) {
  if (!data) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        WakaTime is not configured or temporarily unavailable.
      </div>
    )
  }

  const metrics = [
    { label: "Average Daily Coding Time", value: data.average },
    { label: "Total Last 7 Days", value: data.total },
    { label: "All-Time Coding Since Joined", value: data.allTime },
  ]

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.label} className="gap-1 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="text-xl font-semibold text-foreground sm:text-2xl">
              {metric.value}
            </p>
          </Card>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        {data.range}
        <span className="mx-2 text-border">•</span>
        Last updated {data.updatedAt}
      </p>

      <ChartContainer
        config={chartConfig}
        className="aspect-auto h-72 w-full"
        initialDimension={{ width: 720, height: 288 }}
      >
        <BarChart
          accessibilityLayer
          data={data.chart}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <YAxis
            width={48}
            tickLine={false}
            axisLine={false}
            domain={[0, "auto"]}
            tickFormatter={(value) => `${value}h`}
          />
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                hideLabel
                formatter={(value, _name, item) => (
                  <div className="flex min-w-32 items-center justify-between gap-4">
                    <span className="text-muted-foreground">
                      {item.payload.day}
                    </span>
                    <span className="font-mono font-medium text-foreground">
                      {Number(value).toFixed(1)} hrs
                    </span>
                  </div>
                )}
              />
            }
          />
          <Bar
            dataKey="hours"
            fill="var(--color-hours)"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
