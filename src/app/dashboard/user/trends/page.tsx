'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getAllCities, getCityTrendData } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

const chartConfig = {
  aqi: {
    label: "AQI",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export default function TrendsPage() {
  const [selectedCity, setSelectedCity] = useState('Bengaluru');
  const [cities, setCities] = useState<string[]>([]);
  const [trendData, setTrendData] = useState<{ month: string; aqi: number }[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCities() {
      const cityList = await getAllCities();
      setCities(cityList);
    }
    fetchCities();
  }, []);

  useEffect(() => {
    async function fetchTrendData() {
      if (selectedCity) {
        setIsLoading(true);
        const data = await getCityTrendData(selectedCity);
        setTrendData(data);
        setIsLoading(false);
      }
    }
    fetchTrendData();
  }, [selectedCity]);

  return (
    <div className="space-y-6">
      <div className="mb-6">
          <h1 className="text-3xl font-bold font-headline">AQI Trends</h1>
          <p className="text-muted-foreground">Visualize monthly and yearly air quality patterns for different cities.</p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Monthly AQI Average - {selectedCity}</CardTitle>
              <CardDescription>This chart shows the average Air Quality Index for each month over the last year.</CardDescription>
            </div>
             <div className="w-full sm:w-[200px]">
              <Select onValueChange={setSelectedCity} defaultValue={selectedCity}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full">
             {isLoading ? (
                <Skeleton className="w-full h-full" />
             ) : trendData ? (
                <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                  <AreaChart
                    accessibilityLayer
                    data={trendData}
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
                    <YAxis />
                    <Tooltip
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
             ) : (
                <div className="flex items-center justify-center h-full">
                    <p>No trend data available for {selectedCity}.</p>
                </div>
             )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
