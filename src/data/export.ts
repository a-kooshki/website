import { ExportRegion } from '@/types';

export const exportRegions: ExportRegion[] = [
  {
    id: 'middle-east',
    name: 'Middle East',
    countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'Iraq', 'Jordan'],
    coordinates: { lat: 25.2048, lng: 55.2708 },
  },
  {
    id: 'europe',
    name: 'Europe',
    countries: ['Italy', 'Spain', 'France', 'Germany', 'UK', 'Netherlands', 'Belgium', 'Switzerland'],
    coordinates: { lat: 48.8566, lng: 2.3522 },
  },
  {
    id: 'asia',
    name: 'Asia',
    countries: ['China', 'India', 'Japan', 'South Korea', 'Singapore', 'Malaysia', 'Thailand', 'Vietnam'],
    coordinates: { lat: 35.6762, lng: 139.6503 },
  },
  {
    id: 'north-africa',
    name: 'North Africa',
    countries: ['Egypt', 'Algeria', 'Morocco', 'Tunisia', 'Libya', 'Sudan'],
    coordinates: { lat: 30.0444, lng: 31.2357 },
  },
  {
    id: 'cis',
    name: 'CIS',
    countries: ['Russia', 'Kazakhstan', 'Azerbaijan', 'Turkmenistan', 'Uzbekistan', 'Tajikistan'],
    coordinates: { lat: 55.7558, lng: 37.6173 },
  },
  {
    id: 'americas',
    name: 'Americas',
    countries: ['USA', 'Canada', 'Brazil', 'Mexico', 'Argentina'],
    coordinates: { lat: 40.7128, lng: -74.0060 },
  },
];

export const exportStatistics = {
  totalCountries: 65,
  annualProduction: 500000,
  totalExported: 2500000,
  internationalProjects: 500,
};

export const logisticsCapabilities = [
  'Full container loads (FCL)',
  'Less than container loads (LCL)',
  'Break-bulk shipping',
  'Project cargo handling',
  'Customs clearance assistance',
  'Door-to-door delivery',
  'Insurance coverage',
  'Quality inspection at destination',
];
