import type { AqiData, CityAqiData, Alert } from './types';
import { getAqiInfo } from './utils';

const generateAqiData = (city: string, aqi: number, pollutants: AqiData['pollutants'], mainPollutants: string): AqiData => {
  const { category, className } = getAqiInfo(aqi);
  return {
    id: Math.floor(Math.random() * 1000),
    city,
    aqi,
    category,
    className,
    pollutants,
    mainPollutants,
    recordedAt: new Date().toISOString(),
    trend: 'rising',
    trendReason: 'possible due to low wind speed'
  };
};

const mockAqiData: AqiData[] = [
  generateAqiData('Bengaluru', 142, 
    [{ name: 'PM2.5', value: 55, unit: 'µg/m³' }, { name: 'NO2', value: 25, unit: 'ppb' }, { name: 'O3', value: 30, unit: 'ppb' }, { name: 'PM10', value: 65, unit: 'µg/m³' }],
    'PM2.5, NO₂, O₃, PM10'
  ),
  generateAqiData('Mysore', 95, 
    [{ name: 'PM2.5', value: 35, unit: 'µg/m³' }, { name: 'O3', value: 45, unit: 'ppb' }, { name: 'SO2', value: 5, unit: 'ppb' }, { name: 'NO2', value: 15, unit: 'ppb' }],
    'PM2.5, O₃, SO₂, NO₂'
  ),
  generateAqiData('Delhi', 312, 
    [{ name: 'PM2.5', value: 262, unit: 'µg/m³' }, { name: 'PM10', value: 380, unit: 'µg/m³' }, { name: 'Pb', value: 0.8, unit: 'µg/m³' }, { name: 'CO', value: 2.1, unit: 'ppm' }],
    'PM2.5, PM10, Pb, CO'
  ),
  generateAqiData('New York', 45, 
    [{ name: 'O3', value: 30, unit: 'ppb' }, { name: 'CO', value: 0.5, unit: 'ppm' }, { name: 'NO2', value: 10, unit: 'ppb' }, { name: 'PM2.5', value: 10, unit: 'µg/m³' }],
    'O₃, CO, NO₂, PM2.5'
  ),
  generateAqiData('London', 78, 
    [{ name: 'NO2', value: 40, unit: 'ppb' }, { name: 'PM10', value: 22, unit: 'µg/m³' }, { name: 'SO2', value: 5, unit: 'ppb' }, { name: 'O3', value: 25, unit: 'ppb' }],
    'NO₂, PM10, SO₂, O₃'
  ),
  generateAqiData('Kanpur', 280, 
    [{ name: 'PM2.5', value: 230, unit: 'µg/m³' }, { name: 'SO2', value: 15, unit: 'ppb' }, { name: 'Pb', value: 1.2, unit: 'µg/m³' }, { name: 'NO2', value: 50, unit: 'ppb' }],
    'PM2.5, SO₂, Pb, NO₂'
  ),
  generateAqiData('Lucknow', 251, 
    [{ name: 'PM2.5', value: 201, unit: 'µg/m³' }, { name: 'O3', value: 60, unit: 'ppb' }, { name: 'CO', value: 1.8, unit: 'ppm' }, { name: 'PM10', value: 220, unit: 'µg/m³' }],
    'PM2.5, O₃, CO, PM10'
  ),
  generateAqiData('Mumbai', 198, 
    [{ name: 'PM10', value: 150, unit: 'µg/m³' }, { name: 'CO', value: 1.2, unit: 'ppm' }, { name: 'CO2', value: 450, unit: 'ppm' }, { name: 'SO2', value: 12, unit: 'ppb' }],
    'PM10, CO, CO₂, SO₂'
  ),
  generateAqiData('Patna', 170, 
    [{ name: 'PM2.5', value: 90, unit: 'µg/m³' }, { name: 'NO2', value: 35, unit: 'ppb' }, { name: 'PM10', value: 110, unit: 'µg/m³' }, { name: 'O3', value: 40, unit: 'ppb' }],
    'PM2.5, NO₂, PM10, O₃'
  ),
  generateAqiData('Kolkata', 188,
    [{ name: 'PM2.5', value: 120, unit: 'µg/m³' }, { name: 'SO2', value: 10, unit: 'ppb' }, { name: 'O3', value: 40, unit: 'ppb' }, { name: 'NO2', value: 30, unit: 'ppb' }],
    'PM2.5, SO₂, O₃, NO₂'
  ),
  generateAqiData('Chennai', 110,
    [{ name: 'PM10', value: 80, unit: 'µg/m³' }, { name: 'NO2', value: 30, unit: 'ppb' }, { name: 'PM2.5', value: 45, unit: 'µg/m³' }, { name: 'SO2', value: 8, unit: 'ppb' }],
    'PM10, NO₂, PM2.5, SO₂'
  ),
  generateAqiData('Hyderabad', 135,
    [{ name: 'PM2.5', value: 50, unit: 'µg/m³' }, { name: 'O3', value: 55, unit: 'ppb' }, { name: 'NO2', value: 22, unit: 'ppb' }, { name: 'PM10', value: 70, unit: 'µg/m³' }],
    'PM2.5, O₃, NO₂, PM10'
  ),
  generateAqiData('Ahmedabad', 225,
    [{ name: 'PM10', value: 200, unit: 'µg/m³' }, { name: 'CO', value: 1.5, unit: 'ppm' }, { name: 'SO2', value: 18, unit: 'ppb' }, { name: 'PM2.5', value: 180, unit: 'µg/m³' }],
    'PM10, CO, SO₂, PM2.5'
  ),
  generateAqiData('Pune', 105,
    [{ name: 'PM2.5', value: 40, unit: 'µg/m³' }, { name: 'NO2', value: 28, unit: 'ppb' }, { name: 'PM10', value: 60, unit: 'µg/m³' }, { name: 'O3', value: 50, unit: 'ppb' }],
    'PM2.5, NO₂, PM10, O₃'
  ),
  generateAqiData('Jaipur', 160,
    [{ name: 'PM10', value: 130, unit: 'µg/m³' }, { name: 'O3', value: 65, unit: 'ppb' }, { name: 'CO', value: 1.0, unit: 'ppm' }, { name: 'PM2.5', value: 75, unit: 'µg/m³' }],
    'PM10, O₃, CO, PM2.5'
  ),
  generateAqiData('San Francisco', 30, 
    [{ name: 'O3', value: 20, unit: 'ppb' }, { name: 'CO', value: 0.3, unit: 'ppm' }, { name: 'PM2.5', value: 8, unit: 'µg/m³' }, { name: 'NO2', value: 5, unit: 'ppb' }],
    'O₃, CO, PM2.5, NO₂'
  )
];

const mockAlerts: Alert[] = [
    { id: 1, message: 'High AQI levels recorded in Delhi. Residents are advised to stay indoors.', issuedBy: 'admin', createdAt: '2023-10-27T10:00:00Z' },
    { id: 2, message: 'Air quality in Kanpur is Very Unhealthy. Please wear N95 masks when outdoors.', issuedBy: 'admin', createdAt: '2023-10-27T11:00:00Z' },
]


export async function getAqiDataForCity(city: string): Promise<AqiData | null> {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  const data = mockAqiData.find(d => d.city.toLowerCase() === city.toLowerCase());
  return data || null;
}

export async function getAllCityAqiData(): Promise<CityAqiData[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockAqiData.map(({ city, aqi, category }) => ({ city, aqi, category }));
}

export async function getTopPollutedCities(limit: number = 5): Promise<CityAqiData[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...mockAqiData]
        .sort((a, b) => b.aqi - a.aqi)
        .slice(0, limit)
        .map(({ city, aqi, category }) => ({ city, aqi, category }));
}

export async function getAlerts(): Promise<Alert[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockAlerts;
}

export async function addAlert(message: string): Promise<Alert> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newAlert: Alert = {
        id: Math.max(...mockAlerts.map(a => a.id)) + 1,
        message,
        issuedBy: 'admin',
        createdAt: new Date().toISOString()
    };
    mockAlerts.unshift(newAlert);
    return newAlert;
}


const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generateMonthlyTrend = (baseAqi: number) => {
  return months.map(month => ({
    month,
    aqi: Math.max(20, Math.floor(baseAqi + (Math.random() - 0.5) * 80)),
  }));
};


const mockTrendData = mockAqiData.reduce((acc, cityData) => {
  acc[cityData.city] = generateMonthlyTrend(cityData.aqi);
  return acc;
}, {} as Record<string, { month: string; aqi: number }[]>);


export async function getCityTrendData(city: string): Promise<{ month: string; aqi: number }[] | null> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockTrendData[city] || null;
}

export async function getAllCities(): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockAqiData.map(c => c.city);
}
