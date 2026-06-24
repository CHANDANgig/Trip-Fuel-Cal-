export type VehicleType = 'bike' | 'car';

export type FuelType = 'petrol' | 'ev' | 'cng';

export type MileageUnit =
  | 'km_per_liter'
  | 'liters_per_100_km'
  | 'km_per_kwh'
  | 'kwh_per_100_km'
  | 'km_per_kg'
  | 'kg_per_100_km';

export interface TripInputs {
  vehicleType: VehicleType;
  fuelType: FuelType;
  distance: number; // in kilometers
  mileage: number; // in the selected unit
  mileageUnit: MileageUnit;
  gasPrice: number; // price per unit (Liter / kWh / kg)
  currency: string; // e.g. '$', '€', '₹', '£'
  passengers: number; // to split the trip costs
  isRoundTrip: boolean;
}

export interface CalculationResult {
  totalDistance: number; // accounts for round trip
  totalEnergyRequired: number; // Liters for petrol, kWh for EV, kg for CNG
  totalCost: number;
  costPerKm: number;
  costPerPassenger: number;
  fuelEfficiencyNormalized: number; // normalized to km per unit (km/L, km/kWh, km/kg)
}
