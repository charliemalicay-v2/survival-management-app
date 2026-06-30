"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", impressions: 10, clicks: 5 },
  { month: "February", impressions: 20, clicks: 15 },
  { month: "March", impressions: 30, clicks: 10 },
  { month: "April", impressions: 40, clicks: 30 },
]

const chartConfig = {
  impressions: {
    label: "Page Impressions",
    color: "hsl(var(--chart-1))",
  },
  clicks: {
    label: "Adsense Clicks",
    color: "hsl(var(--chart-2))",
  },
}

export function ComboChart({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="impressions" fill="var(--color-impressions)" radius={[4, 4, 0, 0]} />
          <Line dataKey="clicks" stroke="var(--color-clicks)" strokeWidth={2} dot={{ fill: "var(--color-clicks)" }} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
