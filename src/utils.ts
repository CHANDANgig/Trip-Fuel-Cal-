import { TripInputs, CalculationResult, VehicleType, FuelType, MileageUnit } from './types';

export interface VehiclePreset {
  id: string;
  name: string;
  description: string;
  vehicleType: VehicleType;
  fuelType: FuelType;
  mileage: number; // in default unit
  unit: MileageUnit;
  averageCo2GramPerKm: number; // approximate CO2 emissions for realistic insights!
}

export const ALL_PRESETS: VehiclePreset[] = [
  // === BIKE PETROL PRESETS ===
  {
    id: 'bike-petrol-economy',
    name: 'Economy Petrol Bike',
    description: '100cc - 125cc commuter motorcycle / scooter',
    vehicleType: 'bike',
    fuelType: 'petrol',
    mileage: 50,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 45,
  },
  {
    id: 'bike-petrol-standard',
    name: 'Standard Petrol Bike',
    description: '150cc - 400cc street bike / cruiser',
    vehicleType: 'bike',
    fuelType: 'petrol',
    mileage: 35,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 65,
  },
  {
    id: 'bike-petrol-sport',
    name: 'Performance Petrol Bike',
    description: '500cc+ sports or touring bike',
    vehicleType: 'bike',
    fuelType: 'petrol',
    mileage: 20,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 110,
  },

  // === BIKE EV PRESETS ===
  {
    id: 'bike-ev-scooter',
    name: 'Electric Scooter',
    description: 'Ather, Ola S1 or Lime urban electric scooter',
    vehicleType: 'bike',
    fuelType: 'ev',
    mileage: 30,
    unit: 'km_per_kwh',
    averageCo2GramPerKm: 12, // grid emission equivalent
  },
  {
    id: 'bike-ev-motorcycle',
    name: 'Electric Cruiser / Bike',
    description: 'Revolt RV400 or Zero electric performance bike',
    vehicleType: 'bike',
    fuelType: 'ev',
    mileage: 18,
    unit: 'km_per_kwh',
    averageCo2GramPerKm: 20, // grid emission equivalent
  },

  // === BIKE CNG PRESETS ===
  {
    id: 'bike-cng-commuter',
    name: 'CNG Commuter Bike',
    description: 'e.g. Bajaj Freedom 125 world first CNG motorcycle',
    vehicleType: 'bike',
    fuelType: 'cng',
    mileage: 100,
    unit: 'km_per_kg',
    averageCo2GramPerKm: 25,
  },

  // === CAR PETROL PRESETS ===
  {
    id: 'car-petrol-hybrid',
    name: 'Hybrid / Compact Car',
    description: 'Highly efficient petrol hybrid or small hatchback',
    vehicleType: 'car',
    fuelType: 'petrol',
    mileage: 22,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 95,
  },
  {
    id: 'car-petrol-standard',
    name: 'Standard Sedan / Hatch',
    description: 'Mid-sized petrol family sedan or compact crossover',
    vehicleType: 'car',
    fuelType: 'petrol',
    mileage: 12,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 150,
  },
  {
    id: 'car-petrol-suv',
    name: 'SUV / Large Vehicle',
    description: 'Full-size petrol SUV or crossover',
    vehicleType: 'car',
    fuelType: 'petrol',
    mileage: 8,
    unit: 'km_per_liter',
    averageCo2GramPerKm: 220,
  },

  // === CAR EV PRESETS ===
  {
    id: 'car-ev-compact',
    name: 'Compact Electric Car',
    description: 'Bolt EV, Nissan Leaf or Tata Nexon EV',
    vehicleType: 'car',
    fuelType: 'ev',
    mileage: 6.5,
    unit: 'km_per_kwh',
    averageCo2GramPerKm: 35, // grid emission equivalent
  },
  {
    id: 'car-ev-premium',
    name: 'Premium Electric Sedan',
    description: 'Tesla Model 3, Model Y or BYD Seal',
    vehicleType: 'car',
    fuelType: 'ev',
    mileage: 5.5,
    unit: 'km_per_kwh',
    averageCo2GramPerKm: 40, // grid emission equivalent
  },
  {
    id: 'car-ev-suv',
    name: 'Large Electric SUV',
    description: 'Rivian R1S, Audi e-tron or Hummer EV',
    vehicleType: 'car',
    fuelType: 'ev',
    mileage: 3.5,
    unit: 'km_per_kwh',
    averageCo2GramPerKm: 65, // grid emission equivalent
  },

  // === CAR CNG PRESETS ===
  {
    id: 'car-cng-sedan',
    name: 'CNG Sedan / Hatchback',
    description: 'e.g. Maruti Swift/Dzire CNG or Hyundai i10 CNG',
    vehicleType: 'car',
    fuelType: 'cng',
    mileage: 26,
    unit: 'km_per_kg',
    averageCo2GramPerKm: 85,
  },
  {
    id: 'car-cng-suv',
    name: 'CNG SUV / MUV',
    description: 'e.g. Maruti Brezza CNG or Ertiga CNG',
    vehicleType: 'car',
    fuelType: 'cng',
    mileage: 18,
    unit: 'km_per_kg',
    averageCo2GramPerKm: 110,
  },
];

export function getPresets(vehicleType: VehicleType, fuelType: FuelType): VehiclePreset[] {
  return ALL_PRESETS.filter(
    (preset) => preset.vehicleType === vehicleType && preset.fuelType === fuelType
  );
}

export function getDefaultMileageUnit(fuelType: FuelType): MileageUnit {
  switch (fuelType) {
    case 'ev':
      return 'km_per_kwh';
    case 'cng':
      return 'km_per_kg';
    case 'petrol':
    default:
      return 'km_per_liter';
  }
}

export function getFuelUnitLabel(fuelType: FuelType): string {
  switch (fuelType) {
    case 'ev':
      return 'kWh';
    case 'cng':
      return 'kg';
    case 'petrol':
    default:
      return 'Liters';
  }
}

export function getFuelUnitSingleLabel(fuelType: FuelType): string {
  switch (fuelType) {
    case 'ev':
      return 'kWh';
    case 'cng':
      return 'kg';
    case 'petrol':
    default:
      return 'Liter';
  }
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

  // Normalize fuel efficiency to km per unit (L, kWh, or kg)
  let fuelEfficiencyNormalized = 0;
  if (mileage > 0) {
    if (
      mileageUnit === 'km_per_liter' ||
      mileageUnit === 'km_per_kwh' ||
      mileageUnit === 'km_per_kg'
    ) {
      fuelEfficiencyNormalized = mileage;
    } else {
      // e.g. liters/100km => km/liter is 100 / value
      fuelEfficiencyNormalized = 100 / mileage;
    }
  }

  let totalEnergyRequired = 0;
  if (fuelEfficiencyNormalized > 0) {
    totalEnergyRequired = totalDistance / fuelEfficiencyNormalized;
  }

  const totalCost = totalEnergyRequired * gasPrice;
  const costPerKm = totalDistance > 0 ? totalCost / totalDistance : 0;
  const costPerPassenger = passengers > 0 ? totalCost / passengers : totalCost;

  return {
    totalDistance,
    totalEnergyRequired,
    totalCost,
    costPerKm,
    costPerPassenger,
    fuelEfficiencyNormalized,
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
