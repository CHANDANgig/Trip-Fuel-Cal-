import { TripInputs, CalculationResult, VehicleType, MileageUnit } from './types';

export interface VehiclePreset {
  id: string;
  name: string;
  description: string;
  mileage: number; // in default unit
  unit: MileageUnit;
  averageCo2GramPerKm: number; // approximate CO2 emissions for realistic insights!
}

export const BIKE_PRESETS: VehiclePreset[] = [
  {
    id: 'bike-economy',
    name: 'Economy Commuter',
    description: '100cc - 125cc commuter motorcycle / scooter',
    mileage: 50,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 45,
  },
  {
    id: 'bike-standard',
    name: 'Standard Bike',
    description: '150cc - 400cc street bike / cruiser',
    mileage: 35,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 65,
  },
  {
    id: 'bike-sport',
    name: 'Performance / Cruiser',
    description: '500cc+ sports or touring bike',
    mileage: 20,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 110,
  },
];

export const CAR_PRESETS: VehiclePreset[] = [
  {
    id: 'car-hybrid',
    name: 'Hybrid / Compact Car',
    description: 'Highly efficient hybrid or small hatchback',
    mileage: 22,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 95,
  },
  {
    id: 'car-standard',
    name: 'Standard Sedan / Hatch',
    description: 'Mid-sized family sedan or compact crossover',
    mileage: 12,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 150,
  },
  {
    id: 'car-suv',
    name: 'SUV / Large Vehicle',
    description: 'Full-size SUV, crossover, or 4x4 truck',
    mileage: 8,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 220,
  },
];

export function getPresets(vehicleType: VehicleType): VehiclePreset[] {
  return vehicleType === 'bike' ? BIKE_PRESETS : CAR_PRESETS;
}

export function calculateTrip(inputs: TripInputs): CalculationResult {
  const {
    distance,
    mileage,
    mileageUnit,
    gasPrice,
    isRoundTrip,
    passengers,
  } = inputs;

  const totalDistance = distance * (isRoundTrip ? 2 : 1);

  // Normalize fuel efficiency to km per liter
  let fuelEfficiencyKmL = 0;
  if (mileage > 0) {
    if (mileageUnit === 'km_per_liter') {
      fuelEfficiencyKmL = mileage;
    } else {
      // liters per 100 km => km per liter is 100 / value
      fuelEfficiencyKmL = 100 / mileage;
    }
  }

  let totalFuelLiters = 0;
  if (fuelEfficiencyKmL > 0) {
    totalFuelLiters = totalDistance / fuelEfficiencyKmL;
  }

  const totalCost = totalFuelLiters * gasPrice;
  const costPerKm = totalDistance > 0 ? totalCost / totalDistance : 0;
  const costPerPassenger = passengers > 0 ? totalCost / passengers : totalCost;

  return {
    totalDistance,
    totalFuelLiters,
    totalCost,
    costPerKm,
    costPerPassenger,
    fuelEfficiencyKmL,
  };
}

export const COMMON_CURRENCIES = [
  { symbol: '$', code: 'USD', name: 'US Dollar' },
  { symbol: '€', code: 'EUR', name: 'Euro' },
  { symbol: '£', code: 'GBP', name: 'British Pound' },
  { symbol: '₹', code: 'INR', name: 'Indian Rupee' },
  { symbol: '¥', code: 'JPY', name: 'Yuan/Yen' },
  { symbol: 'A$', code: 'AUD', name: 'Australian Dollar' },
  { symbol: 'CA$', code: 'CAD', name: 'Canadian Dollar' },
  { symbol: '₱', code: 'PHP', name: 'Philippine Peso' },
  { symbol: 'RM', code: 'MYR', name: 'Malaysian Ringgit' },
];
