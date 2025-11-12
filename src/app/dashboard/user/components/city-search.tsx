'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { FormEvent } from 'react';

type CitySearchProps = {
  onSearch: (city: string) => void;
  isLoading: boolean;
};

export function CitySearch({ onSearch, isLoading }: CitySearchProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const city = formData.get('city') as string;
    if (city) {
      onSearch(city);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          name="city"
          type="search"
          placeholder="Enter a city name (e.g., Bengaluru, New York)"
          className="w-full appearance-none bg-card pl-12 pr-24 h-14 text-lg shadow-lg rounded-full"
          disabled={isLoading}
        />
        <Button
          type="submit"
          size="lg"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-11 rounded-full px-6"
          disabled={isLoading}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </Button>
      </div>
    </form>
  );
}
