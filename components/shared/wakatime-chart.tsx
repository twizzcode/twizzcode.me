"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Card } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

// ponytail: Replace static values with WakaTime API data when credentials exist.
const codingData = [
  { day: "Fri", hours: 0.8 },
  { day: "Sat", hours: 0.4 },
  { day: "Sun", hours: 0.6 },
  { day: "Mon", hours: 1.2 },
  { day: "Tue", hours: 4.6 },
  { day: "Wed", hours: 2.1 },
  { day: "Thu", hours: 1.2 },
]

const metrics = [
  { label: "Average Daily Coding Time", value: "1 hr 43 mins" },
  { label: "Total This Week", value: "6 hrs 54 mins" },
  { label: "All-Time Coding Since Joined", value: "408 hrs 44 mins" },
]

const chartConfig = {
  hours: {
    label: "Coding Time",
    color: "var(--foreground)",
  },
} satisfies ChartConfig

export function WakaTimeChart() {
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
        October 16, 2026 – October 22, 2026
        <span className="mx-2 text-border">•</span>
        Last updated October 22, 2026
      </p>

      <ChartContainer
        config={chartConfig}
        className="h-72 w-full aspect-auto"
        initialDimension={{ width: 720, height: 288 }}
      >
        <BarChart
          accessibilityLayer
          data={codingData}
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
