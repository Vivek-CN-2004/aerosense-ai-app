'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const data = [
  { month: 'Jan', aqi: 186 },
  { month: 'Feb', aqi: 212 },
  { month: 'Mar', aqi: 154 },
  { month: 'Apr', aqi: 122 },
  { month: 'May', aqi: 105 },
  { month: 'Jun', aqi: 89 },
  { month: 'Jul', aqi: 75 },
  { month: 'Aug', aqi: 80 },
  { month: 'Sep', aqi: 110 },
  { month: 'Oct', aqi: 160 },
  { month: 'Nov', aqi: 230 },
  { month: 'Dec', aqi: 201 },
];

const chartConfig = {
  aqi: {
    label: "AQI",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export default function TrendsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
          <h1 className="text-3xl font-bold font-headline">AQI Trends</h1>
          <p className="text-muted-foreground">Visualize monthly and yearly air quality patterns.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Monthly AQI Average - Bengaluru</CardTitle>
          <CardDescription>This chart shows the average Air Quality Index for each month over the last year.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full">
             <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <AreaChart
                accessibilityLayer
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <defs>
                    <linearGradient id="fillAqi" x1="0" y1="0" x2="0" y2="1">
                        <stop
                        offset="5%"
                        stopColor="var(--color-aqi)"
                        stopOpacity={0.8}
                        />
                        <stop
                        offset="95%"
                        stopColor="var(--color-aqi)"
                        stopOpacity={0.1}
                        />
                    </linearGradient>
                </defs>
                <Area
                  dataKey="aqi"
                  type="natural"
                  fill="url(#fillAqi)"
                  stroke="var(--color-aqi)"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
