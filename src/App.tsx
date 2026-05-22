import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bike,
  Car,
  Route,
  Fuel,
  Users,
  RefreshCw,
  Info,
  DollarSign,
  ArrowRight,
  Leaf,
  Sparkles,
  HelpCircle,
  Clock,
  Gauge
} from 'lucide-react';
import { TripInputs, VehicleType, MileageUnit } from './types';
import { calculateTrip, getPresets, COMMON_CURRENCIES, VehiclePreset } from './utils';
import MetricCard from './components/MetricCard';

export default function App() {
  // Input State
  const [vehicleType, setVehicleType] = useState<VehicleType>('car');
  const [distance, setDistance] = useState<number>(120);
  const [mileage, setMileage] = useState<number>(12); // standard default for normal car
  const [mileageUnit, setMileageUnit] = useState<MileageUnit>('km_per_liter');
  const [gasPrice, setGasPrice] = useState<number>(1.45); // standard average gas price
  const [currency, setCurrency] = useState<string>('$');
  const [passengers, setPassengers] = useState<number>(1);
  const [isRoundTrip, setIsRoundTrip] = useState<boolean>(false);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('car-standard');

  // Handle preset selection
  const handlePresetSelect = (preset: VehiclePreset) => {
    setSelectedPresetId(preset.id);
    setMileage(preset.mileage);
    setMileageUnit(preset.unit);
  };

  // Whenever vehicle type changes, reset presets and standard defaults
  useEffect(() => {
    const presets = getPresets(vehicleType);
    if (presets.length > 0) {
      // Choose the middle preset as a standard default
      const defaultPreset = presets[1] || presets[0];
      handlePresetSelect(defaultPreset);
    }
  }, [vehicleType]);

  // Calculations
  const inputs: TripInputs = {
    vehicleType,
    distance,
    mileage,
    mileageUnit,
    gasPrice,
    currency,
    passengers,
    isRoundTrip,
  };

  const results = calculateTrip(inputs);

  // Generate comparison data: e.g. If Car is selected, what are Bike stats? If Bike is selected, what are Car stats?
  const alternativeVehicleType: VehicleType = vehicleType === 'car' ? 'bike' : 'car';
  const alternativePresets = getPresets(alternativeVehicleType);
  const alternativePreset = alternativePresets[1] || alternativePresets[0]; // standard alternative
  const alternativeInputs: TripInputs = {
    vehicleType: alternativeVehicleType,
    distance,
    mileage: alternativePreset.mileage,
    mileageUnit: alternativePreset.unit,
    gasPrice,
    currency,
    passengers: vehicleType === 'car' ? 1 : Math.min(passengers, 2), // safety check for bike passengers
    isRoundTrip,
  };
  const alternativeResults = calculateTrip(alternativeInputs);

  const fuelSaved = Math.max(0, results.totalFuelLiters - alternativeResults.totalFuelLiters);
  const costSaved = Math.max(0, results.totalCost - alternativeResults.totalCost);

  // Calculate generic ecological impact
  const currentPresets = getPresets(vehicleType);
  const currentPreset = currentPresets.find(p => p.id === selectedPresetId) || currentPresets[1];
  const co2EmissionsKg = ((results.totalDistance * (currentPreset?.averageCo2GramPerKm || 150)) / 1000).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-indigo-100 selection:text-indigo-950">
      {/* Premium minimal header */}
      <header className="border-b border-slate-200 bg-white px-6 py-5 shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-md shadow-indigo-100">
              <Route className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Trip Fuel Cal
              </h1>
              <p className="text-xs font-medium text-slate-500">
                Created by Chandan G bharathwaj • Travel Fuel & Expense Calculator
              </p>
            </div>
          </div>
          <div className="hidden items-center space-x-1 sm:flex">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="mr-1 h-3 w-3" /> Ready
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: INPUT CONTROLS */}
          <div className="space-y-6 lg:col-span-7">
            {/* 1. Vehicle Selector Tab */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
              <label id="vehicle-label" className="mb-4 block text-sm font-semibold tracking-wide text-slate-500 uppercase">
                1. Select Vehicle Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  id="btn-vehicle-car"
                  onClick={() => setVehicleType('car')}
                  className={`flex flex-col items-center justify-center rounded-xl border-2 p-5 transition-all outline-none ${
                    vehicleType === 'car'
                      ? 'border-indigo-600 bg-indigo-50/20 text-indigo-700 ring-2 ring-indigo-600/10'
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200 hover:bg-slate-100/50'
                  }`}
                >
                  <Car className={`mb-2.5 h-7 w-7 ${vehicleType === 'car' ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="text-sm font-bold">Passenger Car</span>
                  <span className="mt-1 text-[11px] font-medium opacity-80">Sedans, SUVs, Hatches</span>
                </button>

                <button
                  id="btn-vehicle-bike"
                  onClick={() => setVehicleType('bike')}
                  className={`flex flex-col items-center justify-center rounded-xl border-2 p-5 transition-all outline-none ${
                    vehicleType === 'bike'
                      ? 'border-indigo-600 bg-indigo-50/20 text-indigo-700 ring-2 ring-indigo-600/10'
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200 hover:bg-slate-100/50'
                  }`}
                >
                  <Bike className={`mb-2.5 h-7 w-7 ${vehicleType === 'bike' ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span className="text-sm font-bold">Motorbike / Scooter</span>
                  <span className="mt-1 text-[11px] font-medium opacity-80">Commuters, Cruisers</span>
                </button>
              </div>

              {/* Preset Cards below tabs */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                  Quick Efficiency Presets
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {getPresets(vehicleType).map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => handlePresetSelect(preset)}
                      className={`flex flex-col items-start rounded-lg border p-3 text-left transition-all ${
                        selectedPresetId === preset.id
                          ? 'border-indigo-500 bg-indigo-50/10 ring-1 ring-indigo-500'
                          : 'border-slate-100 bg-slate-50/50 hover:border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-800">{preset.name}</span>
                      <span className="mt-0.5 text-[10px] text-slate-500 line-clamp-1 leading-tight">
                        {preset.description}
                      </span>
                      <span className="mt-1.5 font-mono text-[11px] font-semibold text-indigo-600">
                        {preset.mileage} {preset.unit === 'km_per_liter' ? 'km/L' : 'L/100km'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Fuel, Price, Currency parameters */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-5">
              <label className="block text-sm font-semibold tracking-wide text-slate-500 uppercase">
                2. Consumption & Fuel Price
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Mileage field */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label id="label-mileage" htmlFor="input-mileage" className="text-xs font-bold text-slate-600">
                      Fuel Efficiency
                    </label>
                    <div className="flex items-center rounded-md bg-slate-100 p-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          // convert unit km_per_liter to liters_per_100_km: input standard conversion rate
                          // e.g. x km/L => 100/x L/100km
                          setMileageUnit('km_per_liter');
                          if (mileageUnit === 'liters_per_100_km' && mileage > 0) {
                            setMileage(Number((100 / mileage).toFixed(1)));
                          }
                          setSelectedPresetId('');
                        }}
                        className={`rounded-sm px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          mileageUnit === 'km_per_liter'
                            ? 'bg-white text-slate-800 shadow-xs'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        km/L
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMileageUnit('liters_per_100_km');
                          if (mileageUnit === 'km_per_liter' && mileage > 0) {
                            setMileage(Number((100 / mileage).toFixed(1)));
                          }
                          setSelectedPresetId('');
                        }}
                        className={`rounded-sm px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                          mileageUnit === 'liters_per_100_km'
                            ? 'bg-white text-slate-800 shadow-xs'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        L/100km
                      </button>
                    </div>
                  </div>
                  <div className="relative rounded-xl shadow-xs">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Gauge className="h-4 w-4" />
                    </div>
                    <input
                      id="input-mileage"
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={mileage || ''}
                      onChange={(e) => {
                        setMileage(Math.max(0.1, Number(e.target.value)));
                        setSelectedPresetId('');
                      }}
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-16 font-mono text-sm font-semibold outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5">
                      <span className="text-xs font-semibold text-slate-400">
                        {mileageUnit === 'km_per_liter' ? 'km/L' : 'L/100km'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gas Price & Currency selection */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label id="label-gas-price" htmlFor="input-gas-price" className="text-xs font-bold text-slate-600">
                      Fuel Price (per Liter)
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="text-xs font-semibold bg-slate-50 text-slate-600 rounded px-1.5 py-0.5 border border-slate-200 outline-hidden"
                    >
                      {COMMON_CURRENCIES.map((curr) => (
                        <option key={curr.code} value={curr.symbol}>
                          {curr.code} ({curr.symbol})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="relative rounded-xl shadow-xs">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 font-semibold font-mono">
                      {currency}
                    </div>
                    <input
                      id="input-gas-price"
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={gasPrice || ''}
                      onChange={(e) => setGasPrice(Math.max(0.01, Number(e.target.value)))}
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-16 font-mono text-sm font-semibold outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <span className="text-xs font-semibold text-slate-400">/ Liter</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Distance config */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
                  3. Trip Distance
                </label>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsRoundTrip(!isRoundTrip)}
                    className={`inline-flex items-center space-x-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
                      isRoundTrip
                        ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                        : 'border-slate-150 bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <RefreshCw className={`h-3 w-3 ${isRoundTrip ? 'animate-spin-slow text-indigo-600' : ''}`} />
                    <span>Round Trip (×2)</span>
                  </button>
                </div>
              </div>

              {/* Slider & Input */}
              <div className="space-y-4">
                <div className="relative rounded-xl shadow-xs">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Route className="h-4 w-4" />
                  </div>
                  <input
                    id="input-distance"
                    type="number"
                    min="1"
                    max="100000"
                    value={distance || ''}
                    onChange={(e) => setDistance(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-12 font-mono text-sm font-semibold outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5">
                    <span className="text-xs font-semibold text-slate-400">km</span>
                  </div>
                </div>

                {/* Grid of quick additions to quickly adjust kilometers */}
                <div className="flex flex-wrap gap-1.5">
                  {[25, 50, 100, 250, 500].map((addKm) => (
                    <button
                      key={addKm}
                      type="button"
                      onClick={() => setDistance((prev) => Math.max(1, prev + addKm))}
                      className="rounded-lg bg-slate-150/40 border border-slate-200 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100/80 active:scale-95 transition-all"
                    >
                      +{addKm} km
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setDistance(10)}
                    className="ml-auto rounded-lg bg-red-50 border border-red-100 px-3 py-1 text-xs font-bold text-red-600 hover:bg-red-100/50 active:scale-95 transition-all"
                  >
                    Reset
                  </button>
                </div>

                <div>
                  <input
                    type="range"
                    min="5"
                    max="1000"
                    value={distance > 1000 ? 1000 : distance}
                    onChange={(e) => setDistance(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600 outline-none"
                  />
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400 mt-1">
                    <span>5 km</span>
                    <span>500 km</span>
                    <span>1,000+ km</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Split Expense (Passengers multiplier) */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
              <label className="block text-sm font-semibold tracking-wide text-slate-500 uppercase">
                4. Split Trip Cost
              </label>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-slate-400" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Passengers</h4>
                      <p className="text-xs text-slate-400">Divide overall fuel costs among travel buddies</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50">
                    <button
                      type="button"
                      disabled={passengers <= 1}
                      onClick={() => setPassengers(Math.max(1, passengers - 1))}
                      className="h-7 w-7 rounded-md font-bold text-slate-600 hover:bg-slate-100 flex items-center justify-center disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-mono text-sm font-bold text-slate-800">{passengers}</span>
                    <button
                      type="button"
                      disabled={vehicleType === 'bike' && passengers >= 2} // Safety suggestion limits bike to driver + 1 pillon
                      onClick={() => setPassengers((prev) => prev + 1)}
                      className="h-7 w-7 rounded-md font-bold text-slate-600 hover:bg-slate-100 flex items-center justify-center disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                </div>

                {vehicleType === 'bike' && passengers > 1 && (
                  <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-700 border border-amber-100/75">
                    <Info className="h-4 w-4 shrink-0 mt-0.5" />
                    <p className="leading-normal font-medium">
                      Two-wheeled vehicles generally carry a maximum of 2 people safely. Ensure local traffic laws permit passengers!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: REAL-TIME CALCULATION PANEL */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary results summary */}
            <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl shadow-slate-900/10 space-y-6">
              <div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-indigo-400 uppercase tracking-widest">
                  Trip Expense Outlook
                </span>
                <p className="mt-2 text-sm text-slate-400">
                  Total distance: <span className="font-mono text-white font-bold">{results.totalDistance} km</span>
                  {isRoundTrip && <span className="text-xs text-indigo-400"> (incl. Return Trip)</span>}
                </p>
              </div>

              {/* Huge combined total price display */}
              <div className="pt-2 border-t border-slate-800/80">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Total Fuel Cost
                </p>
                <div className="mt-1 flex items-baseline space-x-1">
                  <span className="text-4xl font-extrabold font-sans text-indigo-400">{currency}</span>
                  <span className="text-5xl font-black font-mono tracking-tight">
                    {results.totalCost.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Sub metrics grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Total Fuel Needed
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold">
                    {results.totalFuelLiters.toFixed(1)}{' '}
                    <span className="text-xs font-sans text-slate-400 font-normal">Liters</span>
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Efficiency Normalized
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold">
                    {results.fuelEfficiencyKmL.toFixed(1)}{' '}
                    <span className="text-xs font-sans text-slate-400 font-normal">km/L</span>
                  </p>
                </div>
              </div>

              {/* Cost split display if passengers > 1 */}
              {passengers > 1 && (
                <div className="rounded-2xl bg-slate-800/50 p-4 border border-slate-850 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-300">Each Share</p>
                    <p className="text-[10px] text-slate-400">({passengers} passengers sharing)</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xl font-extrabold text-indigo-300">
                      {currency}
                      {results.costPerPassenger.toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {/* Carbon emission metric */}
              <div className="flex items-center justify-between rounded-xl bg-emerald-950/20 border border-emerald-900/30 px-4 py-3 text-emerald-400 text-xs">
                <div className="flex items-center space-x-2">
                  <Leaf className="h-4 w-4 shrink-0" />
                  <span className="font-medium">Estimated Carbon footprint</span>
                </div>
                <span className="font-mono font-bold">{co2EmissionsKg} kg CO₂</span>
              </div>
            </div>

            {/* Quick Metrics Breakdown cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard
                id="metric-cost-per-km"
                title="Expense/Kilometer"
                value={`${currency}${results.costPerKm.toFixed(3)}`}
                subtitle="Average driving spend"
                icon={DollarSign}
                iconColorClass="text-indigo-600"
              />
              <MetricCard
                id="metric-distance-multiplier"
                title="Distance per 10 L"
                value={`${(results.fuelEfficiencyKmL * 10).toFixed(0)} km`}
                subtitle="On standard 10L canister"
                icon={Route}
                iconColorClass="text-emerald-600"
              />
            </div>

            {/* Travel Mode Comparison Savings Card! */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-indigo-500" />
                  Alternative Travel Insight
                </h4>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Eco Benefit
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                If you made this journey on a standard{' '}
                <span className="font-bold text-slate-700 capitalize">{alternativeVehicleType}</span> with standard consumption instead of a{' '}
                <span className="font-bold text-slate-700 capitalize">{vehicleType}</span>:
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                    {vehicleType === 'car' ? 'Money Saved' : 'Added Expense'}
                  </p>
                  <p className={`mt-1 font-mono text-lg font-bold ${vehicleType === 'car' ? 'text-emerald-650' : 'text-slate-600'}`}>
                    {vehicleType === 'car' ? '+' : '-'}{currency}
                    {Math.abs(results.totalCost - alternativeResults.totalCost).toFixed(2)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                    {vehicleType === 'car' ? 'Fuel Saved' : 'Added Fuel'}
                  </p>
                  <p className={`mt-1 font-mono text-lg font-bold ${vehicleType === 'car' ? 'text-emerald-650' : 'text-slate-600'}`}>
                    {vehicleType === 'car' ? '+' : '-'}{Math.abs(results.totalFuelLiters - alternativeResults.totalFuelLiters).toFixed(1)} L
                  </p>
                </div>
              </div>

              {vehicleType === 'car' ? (
                <div className="rounded-xl bg-emerald-50/50 p-2.5 text-center text-[11px] font-semibold text-emerald-700 flex items-center justify-center gap-1.5">
                  <Leaf className="h-3.5 w-3.5 text-emerald-600" />
                  Choosing a bike saves cash & lowers carbon emissions!
                </div>
              ) : (
                <div className="rounded-xl bg-indigo-50/50 p-2.5 text-center text-[11px] font-semibold text-indigo-700 flex items-center justify-center gap-1.5">
                  <Car className="h-3.5 w-3.5 text-indigo-600" />
                  A car carries more teammates and protects you from weather.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="mt-16 border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-400">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Trip Fuel Cal. Created by Chandan G bharathwaj. All rights reserved.</p>
          <div className="flex items-center space-x-1.5 text-[11px] font-medium text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            <span>Last calculated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
