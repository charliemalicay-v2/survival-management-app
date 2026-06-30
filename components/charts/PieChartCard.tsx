"use client"

import { Pie, PieChart } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { name: "P1", value: 300, fill: "hsl(var(--chart-1))" },
  { name: "P2", value: 50, fill: "hsl(var(--chart-2))" },
  { name: "P3", value: 100, fill: "hsl(var(--chart-3))" },
]

const chartConfig = {
  P1: { label: "P1" },
  P2: { label: "P2" },
  P3: { label: "P3" },
}

export function PieChartCard({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent />} />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={100}
            strokeWidth={2}
          />
        </PieChart>
      </ChartContainer>
    </div>
  )
}
