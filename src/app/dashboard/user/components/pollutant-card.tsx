import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Pollutant } from '@/lib/types';
import { Eye, Droplets, Wind, Cloud, Flame, Biohazard, Beaker } from 'lucide-react';

const pollutantIcons: Record<Pollutant['name'], React.ReactNode> = {
  'PM2.5': <Eye className="w-5 h-5" />,
  'PM10': <Cloud className="w-5 h-5" />,
  'O3': <Wind className="w-5 h-5" />,
  'NO2': <Flame className="w-5 h-5" />,
  'SO2': <Droplets className="w-5 h-5" />,
  'CO': <Cloud className="w-5 h-5" />,
  'CO2': <Beaker className="w-5 h-5" />,
  'Pb': <Biohazard className="w-5 h-5 text-destructive" />,
};

export function PollutantCard({ pollutant, className }: { pollutant: Pollutant; className?: string }) {
  return (
    <Card className={cn("flex items-center p-4", className)}>
        <div className="mr-4 text-muted-foreground">
            {pollutantIcons[pollutant.name]}
        </div>
        <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{pollutant.name}</p>
            <p className="text-xl font-bold">
            {pollutant.value}
            <span className="ml-1 text-xs font-normal text-muted-foreground">{pollutant.unit}</span>
            </p>
        </div>
    </Card>
  );
}
