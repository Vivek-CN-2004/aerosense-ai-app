import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAqiInfo(aqi: number): { category: string; className: string } {
  if (aqi <= 50) {
    return { category: 'Good', className: 'bg-green-500/10 text-green-700 border-green-500/20' };
  }
  if (aqi <= 100) {
    return { category: 'Moderate', className: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20' };
  }
  if (aqi <= 150) {
    return { category: 'Unhealthy for Sensitive Groups', className: 'bg-orange-500/10 text-orange-700 border-orange-500/20' };
  }
  if (aqi <= 200) {
    return { category: 'Unhealthy', className: 'bg-red-500/10 text-red-700 border-red-500/20' };
  }
  if (aqi <= 300) {
    return { category: 'Very Unhealthy', className: 'bg-purple-500/10 text-purple-700 border-purple-500/20' };
  }
  return { category: 'Hazardous', className: 'bg-maroon-500/10 text-maroon-700 border-maroon-500/20' };
}
