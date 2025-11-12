'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { getAqiDataForCity } from '@/lib/data';
import type { AqiData } from '@/lib/types';
import { cn } from '@/lib/utils';
import { PollutantCard } from '../components/pollutant-card';

function ComparisonColumn({ city, onCityChange }: { city: string; onCityChange: (newCity: string) => void; }) {
  const [data, setData] = useState<AqiData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchCity, setSearchCity] = useState(city);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const result = await getAqiDataForCity(searchCity);
      setData(result);
      setIsLoading(false);
    }
    fetchData();
  }, [searchCity]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onCityChange(searchCity);
  };
  
  // This useEffect was removed in a previous attempt, but it's needed to update the local search input when the parent state changes.
  useEffect(() => {
    setSearchCity(city);
  }, [city]);


  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Enter city"
          className="bg-card"
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading}>{isLoading ? "..." : "Search"}</Button>
      </form>
      {isLoading ? (
         <div className="space-y-4">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
      ) : data ? (
        <Card className="flex-1">
          <CardHeader className={cn("p-4 border-b-4 rounded-t-lg", data.className.replace('bg-', 'border-'))}>
            <CardDescription className="font-medium">{data.city}</CardDescription>
            <CardTitle className="text-6xl font-extrabold">{data.aqi}</CardTitle>
            <p className={cn("text-lg font-semibold mt-1 px-3 py-1 rounded-full inline-block", data.className)}>{data.category}</p>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            <h4 className="font-semibold">Pollutants</h4>
            <div className="grid grid-cols-1 gap-2">
                {data.pollutants.map(p => <PollutantCard key={p.name} pollutant={p}/>)}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="flex-1 flex items-center justify-center min-h-[300px]">
          <p className="text-muted-foreground">No data for {searchCity}</p>
        </Card>
      )}
    </div>
  );
}

export default function ComparePage() {
  const [city1, setCity1] = useState('Bengaluru');
  const [city2, setCity2] = useState('Delhi');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div>
        <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline">Compare Air Quality</h1>
            <p className="text-muted-foreground">See how two cities stack up against each other in real-time.</p>
        </div>
      {isClient ? (
        <div className="grid md:grid-cols-2 gap-8">
            <ComparisonColumn city={city1} onCityChange={setCity1} />
            <ComparisonColumn city={city2} onCityChange={setCity2} />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
             <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
      )}
    </div>
  );
}
