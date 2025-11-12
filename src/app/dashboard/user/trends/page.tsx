'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartTooltipContent } from "@/components/ui/chart";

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
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                    <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="aqi" stroke="hsl(var(--primary))" fill="url(#colorAqi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
