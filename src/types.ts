export type VehicleType = 'bike' | 'car';

export type MileageUnit = 'km_per_liter' | 'liters_per_100_km';

export interface TripInputs {
  vehicleType: VehicleType;
  distance: number; // in kilometers
  mileage: number; // in the selected unit
  mileageUnit: MileageUnit;
  gasPrice: number; // price per liter
  currency: string; // e.g. '$', '€', '₹', '£'
  passengers: number; // to split the trip costs
  isRoundTrip: boolean;
}

export interface CalculationResult {
  totalDistance: number; // accounts for round trip
  totalFuelLiters: number;
  totalCost: number;
  costPerKm: number;
  costPerPassenger: number;
  fuelEfficiencyKmL: number; // normalized to km/L for comparisons
}
