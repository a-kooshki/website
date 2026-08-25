import { Statistic } from '@/types';

export const companyStatistics: Statistic[] = [
  {
    id: 'experience',
    value: 25,
    label: 'Years of Experience',
    suffix: '+',
  },
  {
    id: 'production',
    value: 500000,
    label: 'Annual Production',
    suffix: ' Tons',
  },
  {
    id: 'countries',
    value: 65,
    label: 'Countries Exported',
    suffix: '+',
  },
  {
    id: 'projects',
    value: 500,
    label: 'International Projects',
    suffix: '+',
  },
];

export const quarryStatistics = [
  {
    id: 'quarry-area',
    value: 250,
    label: 'Quarry Area',
    suffix: ' Hectares',
  },
  {
    id: 'block-production',
    value: 8000,
    label: 'Blocks per Month',
    suffix: '+',
  },
  {
    id: 'reserves',
    value: 10000000,
    label: 'Stone Reserves',
    suffix: ' Tons',
  },
];

export const processingStatistics = [
  {
    id: 'slab-capacity',
    value: 50000,
    label: 'Slab Production',
    suffix: ' m²/Month',
  },
  {
    id: 'tile-capacity',
    value: 200000,
    label: 'Tile Production',
    suffix: ' m²/Month',
  },
  {
    id: 'cnc-machines',
    value: 15,
    label: 'CNC Machines',
  },
];
