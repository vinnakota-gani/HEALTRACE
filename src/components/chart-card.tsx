"use client"
import type { ComponentProps } from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import type { VitalSignDataPoint } from "@/lib/mock-data"

type ChartCardProps = {
  title: string
  data: VitalSignDataPoint[]
  icon: React.ReactNode
  dataKey: keyof VitalSignDataPoint
  color: string
  yAxisLabel?: string
  thresholds?: { high?: number, low?: number }
}

export function ChartCard({ title, data, icon, dataKey, color, yAxisLabel, thresholds }: ChartCardProps) {
    const chartConfig = {
        [dataKey]: {
            label: title,
            color,
        },
    } satisfies ChartConfig
    
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
                {icon}
            </div>
            <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <LineChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
              top: 5,
              bottom: 5,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}s`}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              label={{ value: yAxisLabel, angle: -90, position: 'insideLeft', offset: -5 }}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey={dataKey}
              type="monotone"
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
            {thresholds?.high && <ReferenceLine y={thresholds.high} label={{value: "High", position: "right"}} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />}
            {thresholds?.low && <ReferenceLine y={thresholds.low} label={{value: "Low", position: "right"}} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
