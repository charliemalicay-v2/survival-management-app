"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", likes: 65 },
  { month: "February", likes: 59 },
  { month: "March", likes: 80 },
  { month: "April", likes: 81 },
  { month: "May", likes: 56 },
  { month: "June", likes: 55 },
  { month: "July", likes: 40 },
]

const chartConfig = {
  likes: {
    label: "Likes",
    color: "hsl(var(--chart-4))",
  },
}

export function BarChartCard({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="likes" fill="var(--color-likes)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
