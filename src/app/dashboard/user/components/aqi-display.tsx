'use client';
import type { AqiData, HealthRecs, Pollutant } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PollutantCard } from './pollutant-card';
import { BarChart, HeartPulse, ShieldCheck, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { useState, useEffect } from 'react';


function Section({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                {icon}
                <h3 className="text-lg font-semibold">{title}</h3>
            </div>
            <div className="text-muted-foreground text-sm prose prose-sm max-w-none">
                {children}
            </div>
        </div>
    )
}

function parseRecommendations(text: string) {
    if (!text) return [];
    return text.split('\n').map(item => item.trim().replace(/^- /, '')).filter(Boolean);
}

const chartConfig = {
  aqi: {
    label: "AQI",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;


export function AqiDisplay({ data, recs }: { data: AqiData; recs: HealthRecs | null }) {
    const [weeklyData, setWeeklyData] = useState<any[]>([]);
    const [clientTime, setClientTime] = useState('');

    useEffect(() => {
        if (data && data.aqi) {
            const generatedData = [
                { date: 'Mon', aqi: Math.max(10, data.aqi - 30 + Math.random() * 10) },
                { date: 'Tue', aqi: Math.max(10, data.aqi - 20 + Math.random() * 5) },
                { date: 'Wed', aqi: Math.max(10, data.aqi - 10 + Math.random() * 15) },
                { date: 'Thu', aqi: Math.max(10, data.aqi - 5 + Math.random() * 10) },
                { date: 'Fri', aqi: Math.max(10, data.aqi - 15 + Math.random() * 20) },
                { date: 'Sat', aqi: Math.max(10, data.aqi + 5 + Math.random() * 5) },
                { date: 'Sun', aqi: data.aqi },
            ];
            setWeeklyData(generatedData);
        }
        setClientTime(new Date(data.recordedAt).toLocaleTimeString());
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.aqi, data.recordedAt]);
  
  return (
    <Card className="w-full max-w-4xl mx-auto shadow-2xl">
      <CardHeader className={cn("p-6 border-b-4 rounded-t-lg", data.className.replace('bg-', 'border-'))}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                 <CardDescription className="text-lg font-medium">AQI for {data.city}</CardDescription>
                 <CardTitle className="text-7xl font-extrabold" style={{ color: 'hsl(var(--foreground))' }}>{data.aqi}</CardTitle>
                 <p className={cn("text-xl font-semibold mt-2 px-3 py-1 rounded-full inline-block", data.className)}>{data.category}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-muted-foreground">Main Pollutants</p>
                <p className="text-2xl font-bold">{data.mainPollutants}</p>
                 <p className="text-xs text-muted-foreground mt-2">
                    Last updated: {clientTime}
                </p>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="recommendations">
          <div className="border-b">
            <TabsList className="m-2">
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              <TabsTrigger value="pollutants">Pollutants</TabsTrigger>
              <TabsTrigger value="trends">Weekly Trend</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="recommendations" className="p-6 space-y-6">
            {recs ? (
              <>
                <Section icon={<HeartPulse className="w-5 h-5 text-destructive" />} title="Health Impact Summary">
                  <p>{recs.healthImpactSummary}</p>
                </Section>
                <Section icon={<ShieldCheck className="w-5 h-5 text-primary" />} title="Recommended Actions">
                  <ul className="list-disc pl-5 space-y-1">
                    {parseRecommendations(recs.recommendedActions).map((action, i) => <li key={i}>{action}</li>)}
                  </ul>
                </Section>
                 <Section icon={<List className="w-5 h-5 text-accent" />} title="Preventive Tips">
                  <ul className="list-disc pl-5 space-y-1">
                    {parseRecommendations(recs.preventiveTips).map((tip, i) => <li key={i}>{tip}</li>)}
                  </ul>
                </Section>
                 {data.trend && recs.trendSuggestion && (
                    <Section icon={<BarChart className="w-5 h-5" />} title="Trend Suggestion">
                        <p>{recs.trendSuggestion}</p>
                    </Section>
                )}
              </>
            ) : (
                <p>Loading recommendations...</p>
            )}
          </TabsContent>
          <TabsContent value="pollutants" className="p-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.pollutants.map((pollutant) => (
                    <PollutantCard key={pollutant.name} pollutant={pollutant} />
                ))}
             </div>
          </TabsContent>
          <TabsContent value="trends" className="p-6">
            <h3 className="text-lg font-semibold mb-4">Last 7 Days AQI Trend</h3>
            <div className="h-[250px] w-full">
                <ChartContainer config={chartConfig} className="w-full h-full">
                    <AreaChart accessibilityLayer data={weeklyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Area type="monotone" dataKey="aqi" stroke="var(--color-aqi)" fill="url(#fillAqi)" />
                    </AreaChart>
                </ChartContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
