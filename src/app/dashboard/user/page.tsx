'use client';

import { useState, useEffect } from 'react';
import { CitySearch } from './components/city-search';
import { AqiDisplay } from './components/aqi-display';
import type { AqiData, HealthRecs } from '@/lib/types';
import { getAqiDataForCity } from '@/lib/data';
import { assessHealthImpact } from '@/ai/flows/health-impact-assessment';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { suggestNearbyCities } from '@/ai/flows/location-based-suggestions';

const WelcomeMessage = () => (
  <div className="text-center p-8 max-w-2xl mx-auto">
    <h1 className="text-4xl font-bold font-headline mb-4">Welcome to AeroSense AI</h1>
    <p className="text-muted-foreground text-lg">
      Your intelligent Air Quality Advisor. Enter a city above to get real-time AQI data, health impacts, and personalized preventive actions.
    </p>
  </div>
);

const LoadingSkeleton = () => (
  <div className="w-full max-w-4xl mx-auto space-y-4">
    <Skeleton className="h-[200px] w-full" />
    <Skeleton className="h-[50px] w-1/3" />
    <Skeleton className="h-[300px] w-full" />
  </div>
);

export default function UserDashboardPage() {
  const [city, setCity] = useState<string>('');
  const [aqiData, setAqiData] = useState<AqiData | null>(null);
  const [recommendations, setRecommendations] = useState<HealthRecs | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    // On initial load, fetch data for a default city
    fetchData('Bengaluru');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = async (targetCity: string) => {
    setIsLoading(true);
    setError(null);
    setAqiData(null);
    setRecommendations(null);
    setSuggestions([]);

    try {
      const data = await getAqiDataForCity(targetCity);
      if (data) {
        setAqiData(data);
        const recs = await assessHealthImpact({
          aqiValue: data.aqi,
          aqiCategory: data.category,
          mainPollutants: data.mainPollutants,
        });
        setRecommendations(recs);
      } else {
        setError(`Real-time data not available for ${targetCity}.`);
        const nearby = await suggestNearbyCities({ city: targetCity });
        setSuggestions(nearby.suggestions);
      }
    } catch (e) {
      setError('An error occurred while fetching data.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (searchedCity: string) => {
    setCity(searchedCity);
    fetchData(searchedCity);
  };

  const handleSuggestionClick = (suggestedCity: string) => {
    setCity(suggestedCity);
    fetchData(suggestedCity);
  }

  return (
    <div className="space-y-6">
       <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline">Air Quality Dashboard</h1>
            <p className="text-muted-foreground">Get real-time AQI data and personalized health recommendations.</p>
        </div>
      <CitySearch onSearch={handleSearch} isLoading={isLoading} />
      
      {isLoading && <LoadingSkeleton />}
      
      {!isLoading && error && (
        <Alert variant="destructive" className="max-w-4xl mx-auto">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error}
            {suggestions.length > 0 && (
                <div className="mt-4">
                    <p>Would you like to view data for a nearby city?</p>
                    <div className="flex gap-2 mt-2">
                        {suggestions.map(s => (
                            <button key={s} onClick={() => handleSuggestionClick(s)} className="underline text-sm">
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            )}
          </AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && aqiData && (
        <AqiDisplay data={aqiData} recs={recommendations} />
      )}

      {!isLoading && !error && !aqiData && !city && <WelcomeMessage />}
    </div>
  );
}
