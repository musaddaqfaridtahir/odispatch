"use client";

import { useState, FormEvent } from "react";
import { Search, Printer, ShieldCheck } from "lucide-react";
import { SAMPLE_BROKERS } from "@/lib/reference-data";
import { LiveLookupResults, LookupKind } from "./LiveLookupResults";

export function CostPerMileCalculator() {
  const [monthlyFixed, setMonthlyFixed] = useState(3200);
  const [monthlyMiles, setMonthlyMiles] = useState(10000);
  const [mpg, setMpg] = useState(6.8);
  const [dieselPrice, setDieselPrice] = useState(3.85);
  const [maintPerMile, setMaintPerMile] = useState(0.18);
  const [driverPayPerMile, setDriverPayPerMile] = useState(0.65);

  const fixedCpm = monthlyMiles > 0 ? monthlyFixed / monthlyMiles : 0;
  const fuelCpm = mpg > 0 ? dieselPrice / mpg : 0;
  const totalCpm = fixedCpm + fuelCpm + maintPerMile + driverPayPerMile;

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Enter Your Monthly Operating Numbers
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Fixed Monthly Costs ($ truck, ins, ELD, dispatch)
            </label>
            <input
              type="number"
              value={monthlyFixed}
              onChange={(e) => setMonthlyFixed(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Monthly Miles Run
            </label>
            <input
              type="number"
              value={monthlyMiles}
              onChange={(e) => setMonthlyMiles(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Truck MPG
            </label>
            <input
              type="number"
              step="0.1"
              value={mpg}
              onChange={(e) => setMpg(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Diesel Price ($/gal)
            </label>
            <input
              type="number"
              step="0.05"
              value={dieselPrice}
              onChange={(e) => setDieselPrice(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Maintenance &amp; Tires ($/mile)
            </label>
            <input
              type="number"
              step="0.01"
              value={maintPerMile}
              onChange={(e) => setMaintPerMile(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Driver Wage / Owner Draw ($/mile)
            </label>
            <input
              type="number"
              step="0.05"
              value={driverPayPerMile}
              onChange={(e) => setDriverPayPerMile(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl gradient-dark text-white p-6 sm:p-7 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-[#FB923C]">
          Your Break-Even Cost Per Mile
        </div>
        <div className="text-5xl font-extrabold">${totalCpm.toFixed(2)}/mi</div>
        <div className="space-y-2 pt-3 border-t border-white/15 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-300">Fixed CPM</span>
            <span className="font-bold">${fixedCpm.toFixed(2)}/mi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Fuel CPM</span>
            <span className="font-bold">${fuelCpm.toFixed(2)}/mi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Maintenance CPM</span>
            <span className="font-bold">${maintPerMile.toFixed(2)}/mi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Driver Draw CPM</span>
            <span className="font-bold">${driverPayPerMile.toFixed(2)}/mi</span>
          </div>
        </div>
        <p className="text-xs text-slate-300 pt-2">
          Target loads at least 20–30% above break-even ($
          {(totalCpm * 1.25).toFixed(2)}/mi+) for healthy business profit.
        </p>
      </div>
    </div>
  );
}

export function DispatchSavingsCalculator() {
  const [weeklyGross, setWeeklyGross] = useState(6000);
  const [commissionPct, setCommissionPct] = useState(8);
  const [truckType, setTruckType] = useState<"semi" | "box">("semi");

  const flatFee = truckType === "semi" ? 250 : 350;
  const pctFee = (weeklyGross * commissionPct) / 100;
  const weeklySavings = pctFee - flatFee;
  const annualSavings = weeklySavings * 52;

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-5">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Compare Flat-Rate vs % Dispatch
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setTruckType("semi")}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border ${
              truckType === "semi"
                ? "bg-[#0F2544] text-white border-[#0F2544]"
                : "bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
            }`}
          >
            Semi ($250/wk)
          </button>
          <button
            type="button"
            onClick={() => setTruckType("box")}
            className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border ${
              truckType === "box"
                ? "bg-[#0F2544] text-white border-[#0F2544]"
                : "bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]"
            }`}
          >
            Box / Hotshot ($350/wk)
          </button>
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold mb-1.5">
            <span>Weekly Gross Revenue</span>
            <span className="text-[#EA580C]">
              ${weeklyGross.toLocaleString()}/wk
            </span>
          </div>
          <input
            type="range"
            min={2500}
            max={12000}
            step={250}
            value={weeklyGross}
            onChange={(e) => setWeeklyGross(Number(e.target.value))}
            className="w-full accent-[#EA580C]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold mb-1.5">
            <span>Percentage Dispatcher Fee</span>
            <span className="text-[#EA580C]">{commissionPct}%</span>
          </div>
          <input
            type="range"
            min={4}
            max={15}
            step={1}
            value={commissionPct}
            onChange={(e) => setCommissionPct(Number(e.target.value))}
            className="w-full accent-[#EA580C]"
          />
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl gradient-primary text-white p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#FB923C]">
            Estimated Savings With odispatch.us
          </div>
          <div className="mt-2 text-4xl sm:text-5xl font-extrabold">
            {annualSavings >= 0
              ? `$${annualSavings.toLocaleString()}/yr`
              : `-$${Math.abs(annualSavings).toLocaleString()}/yr`}
          </div>
          <p className="text-sm text-slate-200 mt-2">
            Weekly fee: <strong>${flatFee}/wk flat</strong> vs{" "}
            <strong>${pctFee.toFixed(0)}/wk</strong> at {commissionPct}%.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-white/20 flex justify-between text-sm">
          <span>Weekly difference:</span>
          <span className="font-extrabold text-emerald-400">
            {weeklySavings >= 0
              ? `Save $${weeklySavings.toFixed(0)}/wk`
              : `+$${Math.abs(weeklySavings).toFixed(0)}/wk`}
          </span>
        </div>
      </div>
    </div>
  );
}

export function FuelCostCalculator() {
  const [miles, setMiles] = useState(1250);
  const [mpg, setMpg] = useState(6.7);
  const [price, setPrice] = useState(3.85);
  const gallons = mpg > 0 ? miles / mpg : 0;
  const totalCost = gallons * price;
  const fuelCpm = miles > 0 ? totalCost / miles : 0;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4 text-sm">
        <h2 className="text-xl font-bold text-[#0F172A]">Trip Fuel Inputs</h2>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Total Trip Miles (Loaded + Deadhead)
          </label>
          <input
            type="number"
            value={miles}
            onChange={(e) => setMiles(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Average Fuel Economy (MPG)
          </label>
          <input
            type="number"
            step="0.1"
            value={mpg}
            onChange={(e) => setMpg(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Diesel Price ($/gal)
          </label>
          <input
            type="number"
            step="0.05"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
      </div>

      <div className="rounded-2xl gradient-dark text-white p-6 space-y-4">
        <div className="text-xs font-bold uppercase text-[#FB923C]">
          Estimated Trip Fuel Cost
        </div>
        <div className="text-5xl font-extrabold">${totalCost.toFixed(2)}</div>
        <div className="space-y-2 pt-3 border-t border-white/15 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-300">Diesel Needed</span>
            <span className="font-bold">{gallons.toFixed(1)} gal</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Fuel Cost Per Mile</span>
            <span className="font-bold">${fuelCpm.toFixed(2)}/mi</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeadheadCalculator() {
  const [linehaul, setLinehaul] = useState(2450);
  const [loadedMiles, setLoadedMiles] = useState(720);
  const [deadheadMiles, setDeadheadMiles] = useState(110);

  const totalMiles = loadedMiles + deadheadMiles;
  const loadedRpm = loadedMiles > 0 ? linehaul / loadedMiles : 0;
  const trueRpm = totalMiles > 0 ? linehaul / totalMiles : 0;
  const deadheadPct = totalMiles > 0 ? (deadheadMiles / totalMiles) * 100 : 0;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4 text-sm">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Load &amp; Empty Miles
        </h2>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Load Payout ($)
          </label>
          <input
            type="number"
            value={linehaul}
            onChange={(e) => setLinehaul(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Loaded Miles
          </label>
          <input
            type="number"
            value={loadedMiles}
            onChange={(e) => setLoadedMiles(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Empty Deadhead Miles to Pickup
          </label>
          <input
            type="number"
            value={deadheadMiles}
            onChange={(e) => setDeadheadMiles(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
      </div>

      <div className="rounded-2xl gradient-dark text-white p-6 space-y-4">
        <div className="text-xs font-bold uppercase text-[#FB923C]">
          True Effective Rate (All Miles)
        </div>
        <div className="text-5xl font-extrabold">${trueRpm.toFixed(2)}/mi</div>
        <div className="space-y-2 pt-3 border-t border-white/15 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-300">Loaded-Only Rate</span>
            <span className="font-bold">${loadedRpm.toFixed(2)}/mi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Total Dispatched Miles</span>
            <span className="font-bold">{totalMiles} mi</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Deadhead Ratio</span>
            <span className="font-bold">{deadheadPct.toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IftaCalculator() {
  const [milesInState, setMilesInState] = useState(4200);
  const [fleetMpg, setFleetMpg] = useState(6.5);
  const [gallonsPurchased, setGallonsPurchased] = useState(550);
  const [stateTaxRate, setStateTaxRate] = useState(0.29);

  const taxableGallons = fleetMpg > 0 ? milesInState / fleetMpg : 0;
  const netGallons = taxableGallons - gallonsPurchased;
  const netTax = netGallons * stateTaxRate;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4 text-sm">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Jurisdiction IFTA Inputs
        </h2>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Taxable Miles Driven in State
          </label>
          <input
            type="number"
            value={milesInState}
            onChange={(e) => setMilesInState(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Quarterly Fleet Average MPG
          </label>
          <input
            type="number"
            step="0.1"
            value={fleetMpg}
            onChange={(e) => setFleetMpg(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Tax-Paid Gallons Purchased in State
          </label>
          <input
            type="number"
            value={gallonsPurchased}
            onChange={(e) => setGallonsPurchased(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            State Diesel Tax Rate ($/gal)
          </label>
          <input
            type="number"
            step="0.01"
            value={stateTaxRate}
            onChange={(e) => setStateTaxRate(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
      </div>

      <div className="rounded-2xl gradient-dark text-white p-6 space-y-4">
        <div className="text-xs font-bold uppercase text-[#FB923C]">
          Estimated Net Jurisdiction Balance
        </div>
        <div className="text-4xl sm:text-5xl font-extrabold">
          {netTax >= 0
            ? `$${netTax.toFixed(2)} Owed`
            : `$${Math.abs(netTax).toFixed(2)} Credit`}
        </div>
        <div className="space-y-2 pt-3 border-t border-white/15 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-300">Taxable Gallons Consumed</span>
            <span className="font-bold">{taxableGallons.toFixed(1)} gal</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">
              Net Taxable / (Credit) Gallons
            </span>
            <span className="font-bold">{netGallons.toFixed(1)} gal</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EarningsCalculator() {
  const [weeklyMiles, setWeeklyMiles] = useState(2400);
  const [rpm, setRpm] = useState(2.75);
  const [mpg, setMpg] = useState(6.7);
  const [diesel, setDiesel] = useState(3.85);
  const [fixedWeekly, setFixedWeekly] = useState(1100);

  const gross = weeklyMiles * rpm;
  const fuel = mpg > 0 ? (weeklyMiles / mpg) * diesel : 0;
  const dispatch = 250;
  const netWeekly = gross - fuel - fixedWeekly - dispatch;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4 text-sm">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Weekly Projections
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Weekly Miles
            </label>
            <input
              type="number"
              value={weeklyMiles}
              onChange={(e) => setWeeklyMiles(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Avg Rate ($/mi)
            </label>
            <input
              type="number"
              step="0.05"
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              MPG
            </label>
            <input
              type="number"
              step="0.1"
              value={mpg}
              onChange={(e) => setMpg(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#334155] mb-1">
              Diesel ($/gal)
            </label>
            <input
              type="number"
              step="0.05"
              value={diesel}
              onChange={(e) => setDiesel(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
        </div>
        <div>
          <label className="block font-semibold text-[#334155] mb-1">
            Weekly Truck / Trailer / Insurance / Misc Fixed ($)
          </label>
          <input
            type="number"
            value={fixedWeekly}
            onChange={(e) => setFixedWeekly(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5"
          />
        </div>
      </div>

      <div className="rounded-2xl gradient-dark text-white p-6 space-y-4">
        <div className="text-xs font-bold uppercase text-[#FB923C]">
          Estimated Net Weekly Take-Home (Before Taxes)
        </div>
        <div className="text-5xl font-extrabold">${netWeekly.toFixed(0)}/wk</div>
        <div className="space-y-2 pt-3 border-t border-white/15 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-300">Weekly Gross</span>
            <span className="font-bold">${gross.toFixed(0)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Fuel Expense</span>
            <span className="font-bold">-${fuel.toFixed(0)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Fixed Truck/Ins Overhead</span>
            <span className="font-bold">-${fixedWeekly.toFixed(0)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">odispatch Flat Rate</span>
            <span className="font-bold text-[#FB923C]">-$250</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/15 font-bold">
            <span>Projected 50-Wk Annual Net</span>
            <span className="text-emerald-400">
              ${(netWeekly * 50).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InvoiceGenerator() {
  const [carrierName, setCarrierName] = useState("Your Trucking Company LLC");
  const [mcNumber, setMcNumber] = useState("MC-1402918");
  const [brokerName, setBrokerName] = useState(
    "Apex Corridor Freight Brokerage LLC"
  );
  const [loadRef, setLoadRef] = useState("LD-90421");
  const [lane, setLane] = useState("Dallas, TX → Atlanta, GA");
  const [linehaul, setLinehaul] = useState(2450);
  const [detention, setDetention] = useState(100);
  const [lumper, setLumper] = useState(0);

  const total = linehaul + detention + lumper;

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-3.5 text-sm print:hidden">
        <h2 className="text-xl font-bold text-[#0F172A]">Invoice Details</h2>
        <input
          type="text"
          value={carrierName}
          onChange={(e) => setCarrierName(e.target.value)}
          placeholder="Carrier Legal Name"
          className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2"
        />
        <input
          type="text"
          value={mcNumber}
          onChange={(e) => setMcNumber(e.target.value)}
          placeholder="MC / USDOT"
          className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2"
        />
        <input
          type="text"
          value={brokerName}
          onChange={(e) => setBrokerName(e.target.value)}
          placeholder="Bill To (Broker / Customer)"
          className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            value={loadRef}
            onChange={(e) => setLoadRef(e.target.value)}
            placeholder="Load / BOL #"
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2"
          />
          <input
            type="text"
            value={lane}
            onChange={(e) => setLane(e.target.value)}
            placeholder="Lane"
            className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs font-semibold text-[#475569]">
              Linehaul $
            </label>
            <input
              type="number"
              value={linehaul}
              onChange={(e) => setLinehaul(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#475569]">
              Detention $
            </label>
            <input
              type="number"
              value={detention}
              onChange={(e) => setDetention(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#475569]">
              Lumper $
            </label>
            <input
              type="number"
              value={lumper}
              onChange={(e) => setLumper(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-accent w-full mt-2 text-sm"
        >
          <Printer className="h-4 w-4" />
          Print / Save PDF Invoice
        </button>
      </div>

      <div className="lg:col-span-7 rounded-2xl border border-[#CBD5E1] bg-white p-8 shadow-sm">
        <div className="flex justify-between items-start pb-6 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-2xl font-extrabold text-[#0F172A]">
              FREIGHT INVOICE
            </h3>
            <p className="text-sm font-semibold text-[#0F2544] mt-1">
              {carrierName}
            </p>
            <p className="text-xs text-[#64748B]">{mcNumber}</p>
          </div>
          <div className="text-right text-sm">
            <div className="font-bold text-[#0F172A]">Load # {loadRef}</div>
            <div className="text-xs text-[#64748B]">
              Terms: Net 30 / QuickPay
            </div>
          </div>
        </div>

        <div className="py-5 border-b border-[#F1F5F9] text-sm">
          <div className="text-xs font-bold uppercase text-slate-400">
            Bill To
          </div>
          <div className="font-semibold text-[#0F172A] mt-1">{brokerName}</div>
          <div className="text-xs text-[#64748B] mt-0.5">Route: {lane}</div>
        </div>

        <table className="w-full text-sm mt-4">
          <thead>
            <tr className="border-b border-[#E2E8F0] text-left text-xs uppercase text-[#64748B]">
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            <tr>
              <td className="py-3">Linehaul Freight Charge ({lane})</td>
              <td className="py-3 text-right font-semibold">
                ${linehaul.toFixed(2)}
              </td>
            </tr>
            {detention > 0 && (
              <tr>
                <td className="py-3">Detention Time</td>
                <td className="py-3 text-right font-semibold">
                  ${detention.toFixed(2)}
                </td>
              </tr>
            )}
            {lumper > 0 && (
              <tr>
                <td className="py-3">Lumper Reimbursement (Receipt Attached)</td>
                <td className="py-3 text-right font-semibold">
                  ${lumper.toFixed(2)}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="mt-6 pt-4 border-t-2 border-[#0F2544] flex justify-between items-center text-lg font-extrabold">
          <span>Total Due</span>
          <span className="text-[#EA580C]">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export function CarrierLookupTool({
  initialQuery = "",
  initialType = "usdot",
}: {
  initialQuery?: string;
  initialType?: string;
}) {
  const defaultKind: LookupKind =
    initialType === "mc" || initialType === "name" ? initialType : "usdot";
  const [type, setType] = useState<LookupKind>(defaultKind);
  const [query, setQuery] = useState(initialQuery);
  const [activeSearch, setActiveSearch] = useState<{
    type: LookupKind;
    q: string;
  } | null>(initialQuery ? { type: defaultKind, q: initialQuery } : null);
  const [tab, setTab] = useState<"live" | "brokers">("live");

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setTab("live");
    setActiveSearch({ type, q: trimmed });
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label="FMCSA search mode"
            value={type}
            onChange={(e) => setType(e.target.value as LookupKind)}
            className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] sm:w-44"
          >
            <option value="usdot">USDOT number</option>
            <option value="mc">MC docket</option>
            <option value="name">Company name</option>
          </select>
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search live FMCSA QCMobile by USDOT, MC, or Company Name..."
              className="w-full rounded-xl border border-[#CBD5E1] pl-10 pr-4 py-3 text-sm text-[#0F172A]"
            />
          </div>
          <button type="submit" className="btn-accent px-6 py-3 text-sm">
            Lookup Live
          </button>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-[#64748B]">
            Queries live FMCSA QCMobile server-side endpoints when{" "}
            <code>FMCSA_WEB_KEY</code> is configured.
          </p>
          <div className="flex rounded-xl border border-[#E2E8F0] p-1 bg-[#F8FAFC]">
            <button
              type="button"
              onClick={() => setTab("live")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === "live"
                  ? "bg-white text-[#0F2544] shadow-xs"
                  : "text-[#64748B]"
              }`}
            >
              Live FMCSA Search
            </button>
            <button
              type="button"
              onClick={() => setTab("brokers")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                tab === "brokers"
                  ? "bg-white text-[#0F2544] shadow-xs"
                  : "text-[#64748B]"
              }`}
            >
              Broker Reference Guide
            </button>
          </div>
        </div>
      </form>

      {tab === "live" ? (
        activeSearch ? (
          <LiveLookupResults type={activeSearch.type} query={activeSearch.q} />
        ) : (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center text-sm text-[#475569]">
            Enter a USDOT number, MC docket number, or carrier name above to
            fetch live FMCSA authorization and safety status.
          </div>
        )
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {SAMPLE_BROKERS.map((b) => (
            <div
              key={b.mc}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-[#0F172A]">{b.name}</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-[#059669] px-2.5 py-0.5 text-[11px] font-bold">
                  <ShieldCheck className="h-3 w-3" />
                  {b.creditRating}
                </span>
              </div>
              <div className="text-xs text-[#475569]">
                {b.mc} · USDOT {b.usdot} · State: {b.state}
              </div>
              <div className="text-xs text-[#334155]">
                Bond: <strong>{b.bondStatus}</strong> · Avg Pay:{" "}
                <strong>{b.avgDaysToPay}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
