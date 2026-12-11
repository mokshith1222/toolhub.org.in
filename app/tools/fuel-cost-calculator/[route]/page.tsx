import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import FuelCostCalculator from "@/components/FuelCostCalculator";
import JsonLd from "@/components/JsonLd";
import { calculateFuelTrip } from "@/lib/calculators";
import { SITE_URL } from "@/lib/catalog";
import { formatInr2 } from "@/lib/format";
import { FUEL_ROUTE_PAGES, getFuelRouteBySlug } from "@/lib/fuelRoutes";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ route: string }[]> {
  return FUEL_ROUTE_PAGES.map((r) => ({ route: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ route: string }>;
}): Promise<Metadata> {
  const { route: routeSlug } = await params;
  const route = getFuelRouteBySlug(routeSlug);
  if (!route) {
    notFound();
  }

  return createPageMetadata({
    title: route.metaTitle,
    description: route.metaDescription,
    path: `/tools/fuel-cost-calculator/${route.slug}`,
  });
}

interface VehicleBenchmark {
  label: string;
  fuelLabel: string;
  efficiency: number;
  efficiencyUnit: string;
  price: number;
  priceUnit: string;
  quantityUnit: string;
}

const VEHICLE_BENCHMARKS: VehicleBenchmark[] = [
  {
    label: "Bike (Petrol)",
    fuelLabel: "Petrol",
    efficiency: 50,
    efficiencyUnit: "km/L",
    price: 102,
    priceUnit: "₹102/L",
    quantityUnit: "L",
  },
  {
    label: "Petrol Car",
    fuelLabel: "Petrol",
    efficiency: 16,
    efficiencyUnit: "km/L",
    price: 102,
    priceUnit: "₹102/L",
    quantityUnit: "L",
  },
  {
    label: "Diesel SUV",
    fuelLabel: "Diesel",
    efficiency: 20,
    efficiencyUnit: "km/L",
    price: 88,
    priceUnit: "₹88/L",
    quantityUnit: "L",
  },
  {
    label: "CNG Car",
    fuelLabel: "CNG",
    efficiency: 24,
    efficiencyUnit: "km/kg",
    price: 82,
    priceUnit: "₹82/kg",
    quantityUnit: "kg",
  },
  {
    label: "Electric Vehicle (EV)",
    fuelLabel: "EV",
    efficiency: 7,
    efficiencyUnit: "km/kWh",
    price: 9,
    priceUnit: "₹9/kWh",
    quantityUnit: "kWh",
  },
];

export default async function FuelRoutePage({
  params,
}: {
  params: Promise<{ route: string }>;
}) {
  const { route: routeSlug } = await params;
  const route = getFuelRouteBySlug(routeSlug);
  if (!route) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/tools/fuel-cost-calculator/${route.slug}`;
  const siblingRoutes = FUEL_ROUTE_PAGES.filter((r) => r.slug !== route.slug);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: route.title,
    url: pageUrl,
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
      "@id": `${SITE_URL}/#organization`,
    },
    description: route.metaDescription,
  };

  const vehicleRows = VEHICLE_BENCHMARKS.map((v) => {
    const oneWay = calculateFuelTrip({
      distance: route.distanceKm,
      isRoundTrip: false,
      efficiency: v.efficiency,
      price: v.price,
      passengers: 1,
      passengersValid: true,
      commuteDays: 22,
      commuteDaysValid: true,
      commuteIncludeReturn: true,
    });
    const roundTrip = calculateFuelTrip({
      distance: route.distanceKm,
      isRoundTrip: true,
      efficiency: v.efficiency,
      price: v.price,
      passengers: 1,
      passengersValid: true,
      commuteDays: 22,
      commuteDaysValid: true,
      commuteIncludeReturn: true,
    });
    return {
      ...v,
      oneWay,
      roundTrip,
    };
  });

  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Fuel Cost Calculator", href: "/tools/fuel-cost-calculator" },
            { name: `${route.fromCity}–${route.toCity}` },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-block text-xs uppercase tracking-wider font-semibold text-blue-300 bg-blue-950/70 border border-blue-800/70 px-3 py-1 rounded-full">
              {route.badge}
            </span>
            <span className="inline-block text-xs font-medium text-gray-200 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">
              {route.fromCity} → {route.toCity} ({route.distanceKm * 2} km return)
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            {route.title}
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl mb-4">
            Estimate petrol, diesel, CNG, or EV charging expenses for the{" "}
            <strong className="text-white">
              {route.fromCity} to {route.toCity} ({route.distanceKm} km one way)
            </strong>{" "}
            corridor, toggle round-trip budgets, and split the fuel bill cleanly on WhatsApp.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-white">Corridor Route:</strong>{" "}
              <span className="text-blue-300">{route.corridorName}</span>
            </span>
            <span className="text-gray-400">
              Drive: {route.estimatedDriveHours} · 1-Way {route.distanceKm} km
            </span>
          </div>
        </header>

        {/* Pre-Configured Interactive Fuel Cost Calculator */}
        <FuelCostCalculator initialDistance={String(route.distanceKm)} />

        {/* Corridor Details Card */}
        <section className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            {route.fromCity}–{route.toCity} Highway Corridor Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Primary Highway Alignment
              </div>
              <p className="text-sm font-medium text-white leading-relaxed">
                {route.corridorName}
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-green-400 mb-1">
                Typical Drive Time &amp; Distance
              </div>
              <p className="text-sm font-medium text-white">
                {route.estimatedDriveHours} · {route.distanceKm} km (1-way) /{" "}
                {route.distanceKm * 2} km (2-way)
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed mb-4">{route.corridorNotes}</p>

          <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 mb-4">
            <h3 className="text-sm font-bold text-white mb-1">{route.workedTripTitle}</h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{route.workedTripBody}</p>
          </div>

          <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs sm:text-sm text-yellow-200 leading-relaxed">
            <strong>FASTag &amp; Local Fuel Rate Note:</strong> Estimates reflect direct fuel or
            EV battery-side energy cost only and <strong>exclude FASTag highway tolls</strong>,
            parking charges, and state-level VAT differences. Enter your actual local pump rate and
            observed vehicle mileage above before splitting group expenses.
          </div>
        </section>

        {/* SSR 5-Vehicle Cost Comparison Table */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            5-Vehicle Illustrative Fuel Cost Comparison ({route.distanceKm} km 1-Way vs.{" "}
            {route.distanceKm * 2} km Round Trip)
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mb-4">
            Side-by-side illustrative estimates across Bike Petrol, Petrol Car, Diesel SUV, CNG Car,
            and EV for {route.fromCity}–{route.toCity} (excluding FASTag tolls and EV grid charger
            losses).
          </p>

          <p className="text-xs text-gray-400 mb-2 sm:hidden">
            Swipe horizontally to view all columns →
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label={`${route.fromCity} to ${route.toCity} 5-vehicle fuel cost comparison table`}
            className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <caption className="sr-only">
                Illustrative fuel quantity, one-way cost, and round-trip cost for{" "}
                {route.fromCity} to {route.toCity} ({route.distanceKm} km) across five vehicle
                categories, excluding FASTag tolls
              </caption>
              <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                <tr>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Vehicle Type
                  </th>
                  <th scope="col" className="p-3.5 whitespace-nowrap">
                    Benchmark Rate
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Fuel/Energy Needed (1-Way)
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    1-Way Cost ({route.distanceKm} km)
                  </th>
                  <th scope="col" className="p-3.5 text-right whitespace-nowrap">
                    Round-Trip Cost ({route.distanceKm * 2} km)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                {vehicleRows.map((row) => (
                  <tr key={row.label} className="hover:bg-gray-900/60 transition-colors">
                    <th scope="row" className="p-3.5 font-semibold text-white whitespace-nowrap">
                      {row.label}
                    </th>
                    <td className="p-3.5 font-mono text-gray-300 whitespace-nowrap">
                      {row.efficiency} {row.efficiencyUnit} @ {row.priceUnit}
                    </td>
                    <td className="p-3.5 text-right font-mono tabular-nums text-gray-200 whitespace-nowrap">
                      {row.oneWay.valid
                        ? `${row.oneWay.totalFuel.toFixed(2)} ${row.quantityUnit}`
                        : "—"}
                    </td>
                    <td className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap">
                      {row.oneWay.valid ? `₹${formatInr2(row.oneWay.totalCost)}` : "—"}
                    </td>
                    <td className="p-3.5 text-right font-mono tabular-nums text-green-400 font-semibold whitespace-nowrap">
                      {row.roundTrip.valid ? `₹${formatInr2(row.roundTrip.totalCost)}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            * All rupee totals above are illustrative estimates at benchmark efficiency and default
            urban fuel rates, excluding FASTag tolls and parking fees.
          </p>
        </section>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary={`Fuel/Energy Needed = ${route.distanceKm} km ÷ Mileage; 1-Way Cost = Fuel Needed × Rate; Round-Trip Cost = (${route.distanceKm * 2} km ÷ Mileage) × Rate.`}
          sourceNote="Benchmark rates (₹102/L Petrol, ₹88/L Diesel, ₹82/kg CNG, ₹9/kWh EV) are illustrative only and exclude FASTag highway tolls and EV charging conversion losses."
        />

        {/* FAQs */}
        <FaqSection items={route.faqs} />

        {/* Sibling Highway Corridors & Related Tools */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Other Popular Indian Highway Fuel Calculators &amp; Travel Tools
          </h2>
          <p className="text-xs text-gray-400 mb-5">
            Compare fuel budgets for other high-traffic Indian expressways or compute drive times
            and per-km running economics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {siblingRoutes.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/tools/fuel-cost-calculator/${sibling.slug}`}
                className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-400 mb-1">
                  {sibling.badge}
                </div>
                <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {sibling.title}
                </div>
                <div className="text-xs text-gray-400 mt-1.5">
                  {sibling.distanceKm} km (1-way) · {sibling.estimatedDriveHours}
                </div>
              </Link>
            ))}
          </div>

          <div className="pt-5 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">⛽</span> Full Fuel Cost Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Customize any route distance, monthly commute projection, and passenger bill split.
              </div>
            </Link>
            <Link
              href="/guides/car-running-cost-per-km-india"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> Car Running Cost Per KM Guide
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Compare Petrol, Diesel, CNG, and EV cost/km with the tank-to-tank mileage method.
              </div>
            </Link>
            <Link
              href="/tools/speed-distance-time"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-4 rounded-xl transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">⏱️</span> Speed, Distance &amp; Time
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Estimate highway arrival times and average speed for your {route.fromCity}–
                {route.toCity} drive.
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
