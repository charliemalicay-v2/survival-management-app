"use client"

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", views: 65 },
  { month: "February", views: 59 },
  { month: "March", views: 80 },
  { month: "April", views: 81 },
  { month: "May", views: 56 },
  { month: "June", views: 55 },
  { month: "July", views: 40 },
]

const chartConfig = {
  views: {
    label: "Views",
    color: "hsl(var(--chart-3))",
  },
}

export function LineChartCard({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line type="monotone" dataKey="views" stroke="var(--color-views)" strokeWidth={2} dot={{ fill: "var(--color-views)" }} />
        </LineChart>
      </ChartContainer>
    </div>
  )
}
