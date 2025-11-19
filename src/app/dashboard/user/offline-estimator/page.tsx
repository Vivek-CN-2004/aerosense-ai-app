'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  estimateAqiOffline,
} from '@/ai/flows/offline-aqi-estimator';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, Thermometer, Wind, Eye, Cloud, TrafficCone } from 'lucide-react';
import {
  OfflineAqiEstimatorInputSchema,
  type OfflineAqiEstimatorInput,
  type OfflineAqiEstimatorOutput,
} from '@/lib/aqi-estimator-types';

const visibilityOptions = ['Clear', 'Moderate', 'Low'];
const smokeSmellOptions = ['No', 'Yes'];
const dustLevelOptions = ['Low', 'Medium', 'High'];
const trafficDensityOptions = ['Low', 'Medium', 'High'];
const weatherTypeOptions = ['Sunny', 'Cloudy', 'Rainy'];

export default function OfflineEstimatorPage() {
  const [estimation, setEstimation] = useState<OfflineAqiEstimatorOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<OfflineAqiEstimatorInput>({
    resolver: zodResolver(OfflineAqiEstimatorInputSchema),
    defaultValues: {
      visibility: 'Clear',
      smokeSmell: 'No',
      dustLevel: 'Low',
      trafficDensity: 'Low',
      weatherType: 'Sunny',
    },
  });

  async function onSubmit(values: OfflineAqiEstimatorInput) {
    setIsLoading(true);
    setEstimation(null);
    try {
      const result = await estimateAqiOffline(values);
      setEstimation(result);
    } catch (error) {
      console.error('Error fetching AQI estimation:', error);
      // You could show an error toast here
    } finally {
      setIsLoading(false);
    }
  }

  const renderResult = () => (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Estimation Result</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : estimation ? (
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground">Estimated AQI Range</p>
              <p className="text-3xl font-bold">{estimation.estimatedAqi}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="text-xl font-semibold">{estimation.aqiCategory}</p>
            </div>
            <Separator />
            <div className="space-y-4">
              <p className="font-semibold">Analysis</p>
              <p>
                <strong>Reasoning:</strong> {estimation.reason}
              </p>
              <p>
                <strong>Health Impact:</strong> {estimation.healthImpactSummary}
              </p>
              <p>
                <strong>Safety Tips:</strong> {estimation.safetyRecommendations}
              </p>
               <p>
                <strong>General Tips:</strong> {estimation.generalPollutionTips}
              </p>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Offline AQI Estimator</h1>
        <p className="text-muted-foreground">
          Estimate local air quality based on your observations.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Enter Your Observations</CardTitle>
            <CardDescription>
              Provide the following details to get an AQI estimate.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="visibility"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="flex items-center gap-2"><Eye size={16}/> Visibility</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select visibility" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {visibilityOptions.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <FormField
                    control={form.control}
                    name="smokeSmell"
                    render={({ field }) => (
                        <FormItem>
                         <FormLabel className="flex items-center gap-2"><Wind size={16}/> Smoke Smell</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Is there a smell of smoke?" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {smokeSmellOptions.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <FormField
                    control={form.control}
                    name="dustLevel"
                    render={({ field }) => (
                        <FormItem>
                         <FormLabel className="flex items-center gap-2"><Cloud size={16}/> Dust Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select dust level" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {dustLevelOptions.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <FormField
                    control={form.control}
                    name="trafficDensity"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="flex items-center gap-2"><TrafficCone size={16}/> Traffic Density</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select traffic density" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            {trafficDensityOptions.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                 <FormField
                  control={form.control}
                  name="weatherType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Thermometer size={16}/> Weather Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select weather type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {weatherTypeOptions.map(option => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? 'Estimating...' : 'Estimate AQI'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {(isLoading || estimation) && renderResult()}
      </div>
    </div>
  );
}
