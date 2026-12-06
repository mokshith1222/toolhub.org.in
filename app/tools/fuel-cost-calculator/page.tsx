import Link from "next/link";
import FuelCostCalculator from "@/components/FuelCostCalculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { calculateFuelTrip } from "@/lib/calculators";
import { formatInr2 } from "@/lib/format";
import { FUEL_ROUTE_PAGES } from "@/lib/fuelRoutes";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Fuel Cost Calculator – Petrol, Diesel, CNG & EV",
  description:
    "Free Fuel Cost Calculator for India. Estimate trip fuel expenses, litres needed, cost per km, and monthly commute budgets for Petrol, Diesel, CNG, and EVs.",
  path: "/tools/fuel-cost-calculator",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Fuel Cost Calculator",
  url: "https://toolhub.org.in/tools/fuel-cost-calculator",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  isAccessibleForFree: true,
  inLanguage: "en-IN",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  publisher: {
    "@id": "https://toolhub.org.in/#organization",
  },
  description:
    "Free browser-based fuel expense calculator to estimate journey costs, fuel quantities, and cost per km across Petrol, Diesel, CNG, and Electric Vehicles.",
};

const FAQS: FaqEntry[] = [
  {
    question: "How do I calculate monthly commute petrol expenses?",
    answerText:
      "To calculate monthly commute fuel costs: enter your one-way distance, tick the return journey option in the commute panel (e.g., 20 km one-way = 40 km daily), and pick your working days per month (20, 22, 26, or custom 1–31 days). The calculator computes daily, monthly, and 12-month projections automatically.",
  },
  {
    question: "How much petrol is needed for a 100 km trip?",
    answerText:
      "Enter 100 in Trip Distance along with your vehicle mileage and local petrol rate to get exact litres (100 ÷ mileage) and trip cost—for example, 6.67 litres (₹680) at 15 km/L and ₹102/L. For vehicle-wise mileage tables covering bikes, hatchbacks, and SUVs, read our 100 km Petrol Cost Guide.",
    answerNode: (
      <>
        Enter 100 in Trip Distance along with your vehicle mileage and local petrol rate to get exact
        litres (<code className="text-gray-200">100 ÷ mileage</code>) and trip cost—for example,
        6.67 litres (₹680) at 15 km/L and ₹102/L. For vehicle-wise mileage tables covering bikes,
        hatchbacks, and SUVs, read our{" "}
        <Link href="/guides/petrol-cost-for-100-km" className="text-blue-400 hover:underline">
          100 km Petrol Cost Guide
        </Link>
        .
      </>
    ),
  },
  {
    question: "Are the fuel prices in this calculator live rates?",
    answerText:
      "No. The pre-filled fuel prices (e.g. ₹102 for Petrol, ₹88 for Diesel, ₹82 for CNG, and ₹9/kWh for EV) are illustrative defaults based on typical Indian urban rates. Fuel prices fluctuate daily across states, cities, and pump operators, so enter your local rate in the Fuel Price field for an accurate estimate.",
  },
  {
    question: "How do you calculate trip fuel cost?",
    answerText:
      "Trip fuel cost is calculated in two steps: first, divide total journey distance (in kilometres) by your vehicle's mileage (in km/L, km/kg, or km/kWh) to get the total fuel or energy required. Next, multiply that quantity by the current price per litre, kg, or kWh to find the total expense.",
  },
  {
    question: "How do I calculate fuel cost per kilometre (running cost)?",
    answerText:
      "The calculator computes Running Cost / km by dividing Fuel Price by Vehicle Mileage (e.g., ₹102/L ÷ 17 km/L = ₹6.00/km). To compare Petrol, Diesel, CNG, and EV running economics or measure real mileage with the tank-to-tank method, read our Car Running Cost Per KM in India Guide.",
    answerNode: (
      <>
        The calculator computes Running Cost / km by dividing Fuel Price by Vehicle Mileage (e.g.,
        ₹102/L ÷ 17 km/L = ₹6.00/km). To compare Petrol, Diesel, CNG, and EV running economics or
        measure real mileage with the tank-to-tank method, read our{" "}
        <Link href="/guides/car-running-cost-per-km-india" className="text-blue-400 hover:underline">
          Car Running Cost Per KM in India Guide
        </Link>
        .
      </>
    ),
  },
  {
    question: "Why does my vehicle's real-world mileage differ from manufacturer claims?",
    answerText:
      "Manufacturer figures (such as ARAI ratings under AIS-137 in India) are tested under controlled laboratory conditions. Real-world mileage varies based on stop-and-go city traffic, air conditioning usage, driving habits, tire inflation pressure, vehicle load, and terrain.",
  },
  {
    question: "Can I use this calculator for electric vehicles (EVs)?",
    answerText:
      "Yes. Switch the fuel type to Electric (EV), then enter your trip distance, your EV's efficiency in kilometres per kWh (typically 6 to 8 km/kWh for passenger cars), and your domestic or commercial charging tariff (₹ per kWh). Note that wall-to-wheel AC or DC charging losses (typically 10%–15%) are not automatically added to battery consumption.",
  },
  {
    question: "How do I split petrol expenses with friends on a road trip?",
    answerText:
      "Enter your total trip distance, mileage, and fuel price, then set the Split Between Passengers field to the number of people sharing the ride. The calculator immediately divides the total fuel bill equally and displays the per-person amount.",
  },
];

const TRIP_DISTANCE_BENCHMARKS = [100, 250, 500] as const;

const VEHICLE_COST_BENCHMARKS = [
  { label: "Bike Petrol", assumption: "50 km/L @ ₹102/L", efficiency: 50, price: 102 },
  { label: "Hatchback Petrol", assumption: "16 km/L @ ₹102/L", efficiency: 16, price: 102 },
  { label: "Diesel SUV", assumption: "20 km/L @ ₹88/L", efficiency: 20, price: 88 },
  { label: "CNG Car", assumption: "24 km/kg @ ₹82/kg", efficiency: 24, price: 82 },
  { label: "Electric Vehicle (EV)", assumption: "7 km/kWh @ ₹9/kWh", efficiency: 7, price: 9 },
] as const;

export default function FuelCostCalculatorPage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Fuel Cost Calculator", href: "/tools/fuel-cost-calculator" },
          ]}
        />

        {/* Page Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Fuel Cost &amp; Mileage Calculator
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-3">
            Estimate trip fuel expenses, total fuel needed, and cost per kilometre across India.
            Supports <strong>Petrol, Diesel, CNG, and Electric Vehicles (EVs)</strong> with passenger cost-splitting.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-yellow-300/90 bg-yellow-950/40 border border-yellow-800/50 px-3 py-1.5 rounded-lg">
            <span aria-hidden="true">ℹ️</span>
            <span>
              <strong>Note on Fuel Prices:</strong> Default fuel prices are illustrative. Enter your current local pump rates for precise estimates.
            </span>
          </div>
        </header>

        {/* Interactive Calculator Component */}
        <FuelCostCalculator />

        {/* Content Section: Mathematical Formulas & Toggles */}
        <section className="mt-12 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How Fuel Expenses Are Calculated
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Calculating your road trip or daily commute fuel budget involves three core equations across
            Petrol, Diesel, CNG, and Electric Vehicles:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-blue-400 mb-1">1. Fuel / Energy Needed</h3>
              <p className="font-mono text-sm text-white mb-2">Distance ÷ Mileage</p>
              <p className="text-xs text-gray-400">
                Divides total trip kilometres by vehicle economy (km/L, km/kg, or km/kWh).
              </p>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-green-400 mb-1">2. Total Fuel Cost</h3>
              <p className="font-mono text-sm text-white mb-2">Fuel Needed × Fuel Price</p>
              <p className="text-xs text-gray-400">
                Multiplies fuel volume or kWh energy by your current local rate.
              </p>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-yellow-400 mb-1">3. Cost Per Kilometre</h3>
              <p className="font-mono text-sm text-white mb-2">Fuel Price ÷ Mileage</p>
              <p className="text-xs text-gray-400">
                Gives the direct fuel or energy expenditure for every kilometre driven.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4 text-xs text-gray-400 leading-relaxed">
              <strong className="text-gray-200">Round Trip (Return Journey) Toggle:</strong> Checking{" "}
              <em>Round Trip (Return Journey)</em> under Trip Distance doubles only the single-trip
              distance (<code className="text-blue-400">Entered km × 2</code>) for total trip fuel,
              bill, and per-passenger split without changing Running Cost / km or altering the Commute Projection panel.
            </div>

            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4 text-xs text-gray-400 leading-relaxed">
              <strong className="text-gray-200">Commute Return Toggle (2-Way):</strong> Inside{" "}
              <em>Regular Commute Expense Projection</em>, the{" "}
              <em>Include return journey in daily commute (2-way)</em> checkbox works independently of
              the main trip toggle. It takes your entered one-way distance, doubles it when checked (or
              keeps it 1-way when unchecked), and multiplies by your selected working days per month (20, 22, 26, or custom 1–31 days).
            </div>

            <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs text-yellow-200/90 leading-relaxed">
              <strong>Calculation Scope &amp; Limitations:</strong> This tool estimates direct fuel or
              battery-side energy expenditure only. It does <strong>not</strong> include highway tolls
              (FASTag), parking fees, periodic servicing, insurance, tyres, depreciation, or EV AC/DC
              wall-to-battery charging losses (typically 10%–15% higher grid kWh billed than usable pack energy).
            </div>
          </div>
        </section>

        {/* SSR Featured-Snippet Reference Table (100 km / 250 km / 500 km) */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Illustrative Fuel Cost Table: 100 km, 250 km &amp; 500 km Trips (India)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Quick comparison of running cost per km and total trip expense across five popular Indian
            vehicle categories using illustrative fuel rates (excluding FASTag tolls).
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Illustrative fuel cost comparison table for 100 km, 250 km, and 500 km trips"
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Illustrative fuel costs for 100 km, 250 km, and 500 km trips across Bike Petrol,
                Hatchback Petrol, Diesel SUV, CNG Car, and EV
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Vehicle &amp; Benchmark
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Cost / km
                  </th>
                  {TRIP_DISTANCE_BENCHMARKS.map((km) => (
                    <th key={km} scope="col" className="p-3.5 text-right whitespace-nowrap">
                      {km} km Cost
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {VEHICLE_COST_BENCHMARKS.map((v) => {
                  const perKm = v.price / v.efficiency;
                  return (
                    <tr key={v.label} className="hover:bg-gray-900/60 transition-colors">
                      <th scope="row" className="p-3.5 whitespace-nowrap">
                        <div className="font-semibold text-white">{v.label}</div>
                        <div className="text-xs font-normal font-mono text-gray-400">
                          {v.assumption}
                        </div>
                      </th>
                      <td className="p-3.5 text-right font-mono tabular-nums text-green-400 font-semibold whitespace-nowrap">
                        ₹{formatInr2(perKm)}/km
                      </td>
                      {TRIP_DISTANCE_BENCHMARKS.map((km) => {
                        const res = calculateFuelTrip({
                          distance: km,
                          isRoundTrip: false,
                          efficiency: v.efficiency,
                          price: v.price,
                          passengers: 1,
                          passengersValid: true,
                          commuteDays: 22,
                          commuteDaysValid: true,
                          commuteIncludeReturn: true,
                        });
                        return (
                          <td
                            key={km}
                            className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap"
                          >
                            {res.valid ? `₹${formatInr2(res.totalCost)}` : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Worked Examples Section */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Illustrative Worked Examples (Petrol, Diesel, CNG &amp; EV)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                City Commuter (Petrol Car)
              </span>
              <p className="text-sm text-white font-medium mt-1 mb-2">350 km Weekend Trip</p>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• Fuel: Petrol at ₹102/L</li>
                <li>• Mileage: 14 km/L</li>
                <li>• Fuel Required: 25.00 L</li>
                <li>• Total Cost: <strong className="text-white">₹2,550.00</strong></li>
                <li>• Cost/km: <strong className="text-green-400">₹7.29/km</strong></li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Highway Cruising (Diesel)
              </span>
              <p className="text-sm text-white font-medium mt-1 mb-2">600 km Highway Journey</p>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• Fuel: Diesel at ₹88/L</li>
                <li>• Mileage: 20 km/L</li>
                <li>• Fuel Required: 30.00 L</li>
                <li>• Total Cost: <strong className="text-white">₹2,640.00</strong></li>
                <li>• Cost/km: <strong className="text-green-400">₹4.40/km</strong></li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                Daily Commuter (CNG)
              </span>
              <p className="text-sm text-white font-medium mt-1 mb-2">120 km Urban / Intercity Loop</p>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• Fuel: CNG at ₹82/kg</li>
                <li>• Mileage: 24 km/kg</li>
                <li>• CNG Required: 5.00 kg</li>
                <li>• Total Cost: <strong className="text-white">₹410.00</strong></li>
                <li>• Cost/km: <strong className="text-green-400">₹3.42/km</strong></li>
              </ul>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                Electric Vehicle (EV Home Charging)
              </span>
              <p className="text-sm text-white font-medium mt-1 mb-2">210 km Outstation Leg</p>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• Tariff: ₹9/kWh (residential electricity)</li>
                <li>• Efficiency: 7 km/kWh</li>
                <li>• Energy Used: 30.00 kWh (before charger losses)</li>
                <li>• Total Cost: <strong className="text-white">₹270.00</strong></li>
                <li>• Cost/km: <strong className="text-green-400">₹1.29/km</strong></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Practical Input Accuracy Guide */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            How to Get Accurate Calculator Inputs (Fuel Rate, Mileage &amp; Commute)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">1. Enter Your Local Pump Rate or EV Tariff</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Petrol, Diesel, and CNG rates differ across Indian states due to local VAT. For EVs, enter
                your home slab tariff (often ₹6–₹10/kWh) or DC fast-charging rate (often ₹18–₹25/kWh) for
                realistic trip totals.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">2. Use Real-World Mileage Over Brochure Claims</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                ARAI numbers reflect laboratory tests. Measure your car or bike&apos;s real economy with the
                tank-to-tank method (explained in our{" "}
                <Link href="/guides/car-running-cost-per-km-india" className="text-blue-400 hover:underline">
                  Car Running Cost Guide
                </Link>
                ) before budgeting long trips.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">3. Avoid Double-Counting Return Distance</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Always enter your <strong>one-way</strong> distance in Trip Distance when using either the
                Round Trip toggle or the Commute Return toggle. If you type round-trip distance manually,
                keep both return checkboxes unchecked.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">4. Account for Traffic, AC &amp; Charging Losses</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Heavy city gridlock and summer AC usage reduce km/L compared to open highways, while EVs draw
                roughly 10%–15% more units from a wall meter than delivered to the battery. Adjust efficiency
                conservatively for tighter budgets.
              </p>
            </div>
          </div>
        </section>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary="Fuel Needed = Distance ÷ Mileage; Total Cost = Fuel Needed × Fuel Price; Running Cost/km = Fuel Price ÷ Mileage."
          sourceNote="Works across Petrol (km/L), Diesel (km/L), CNG (km/kg), and EV (km/kWh). Official mileage claims in India follow MoRTH / ARAI AIS-137 laboratory tests; real-world economy varies with traffic, AC, and load."
        />

        {/* Frequently Asked Questions */}
        <FaqSection items={FAQS} />

        {/* Popular Indian Highway Fuel Calculators */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Popular Indian Highway Fuel Calculators
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-5">
            Launch a corridor-specific calculator pre-filled with highway distance, drive time notes,
            and a 5-vehicle cost comparison table:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FUEL_ROUTE_PAGES.map((route) => (
              <Link
                key={route.slug}
                href={`/tools/fuel-cost-calculator/${route.slug}`}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                  {route.badge}
                </div>
                <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {route.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1.5">
                  {route.fromCity} → {route.toCity} · {route.estimatedDriveHours}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Tools & Guides Navigation */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-4">Related Travel Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/guides/car-running-cost-per-km-india"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🚗</span> Car Running Cost Per KM Guide
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Learn the formula, tank-to-tank mileage method, and compare Petrol, Diesel, CNG, and EV costs.
              </p>
            </Link>
            <Link
              href="/guides/petrol-cost-for-100-km"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> 100 km Petrol Guide
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Read our worked formula, vehicle mileage benchmarks, and running cost examples.
              </p>
            </Link>
            <Link
              href="/tools/speed-distance-time"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">⏱️</span> Speed, Distance &amp; Time
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Calculate journey duration, travel speed, or distance before estimating fuel budgets.
              </p>
            </Link>
            <Link
              href="/tools/speed-converter"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🔁</span> Speed Unit Converter
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Convert speed values across km/h, mph, knots, and m/s with mathematical precision.
              </p>
            </Link>
            <Link
              href="/tools/loan-emi-calculator"
              className="sm:col-span-2 p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🏦</span> Car / Bike Loan EMI Calculator (India)
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Estimate monthly vehicle loan EMIs, total interest payable, and year-by-year repayment schedules in ₹ alongside your fuel budget.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
