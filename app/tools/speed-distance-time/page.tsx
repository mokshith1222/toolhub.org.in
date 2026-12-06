import Link from "next/link";
import SpeedDistanceTimeCalculator from "@/components/SpeedDistanceTimeCalculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection, { type FaqEntry } from "@/components/FaqSection";
import FormulaVerificationNote from "@/components/FormulaVerificationNote";
import JsonLd from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Speed Distance Time Calculator – Formula & Math",
  description:
    "Free speed distance time calculator: find average speed, journey distance, or trip travel time with automatic unit conversions and worked examples.",
  path: "/tools/speed-distance-time",
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Speed Distance Time Calculator",
  url: "https://toolhub.org.in/tools/speed-distance-time",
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
    "Free online calculator to compute speed, distance, or travel time with automatic unit conversions and step-by-step formulas.",
};

const FAQS: FaqEntry[] = [
  {
    question: "How do I find speed from distance and time?",
    answerText:
      "To find speed from distance and time, use the formula Speed = Distance ÷ Time. First, ensure your time is in hours (e.g. 1 hour and 30 minutes = 1.5 hours). Then divide total distance by total time to get your speed in km/h, mph, m/s, or knots.",
  },
  {
    question: "How do I calculate distance using speed and time?",
    answerText:
      "To calculate distance, multiply your average speed by the elapsed time: Distance = Speed × Time. For example, if you maintain 80 km/h for 2.5 hours, you cover 80 × 2.5 = 200 kilometers.",
  },
  {
    question: "Why is my real driving time usually longer than the calculated time?",
    answerText:
      "The theoretical calculation assumes a constant, uninterrupted speed throughout the trip. In real road conditions, traffic signals, congestion, toll plazas, rest stops, and speed limits reduce your overall average speed below your top cruising speed. While some drivers choose to add a buffer to their estimates for unexpected delays, no fixed percentage applies universally to all journeys.",
  },
  {
    question: "How do I convert minutes into decimal hours for travel calculations?",
    answerText:
      "Divide the number of minutes by 60 (and seconds by 3,600). For example: 15 minutes is 15 ÷ 60 = 0.25 hours; 30 minutes is 0.5 hours; and 45 minutes is 0.75 hours. Our calculator automatically handles hours, minutes, and seconds conversions in real time.",
  },
  {
    question: "What is the difference between average speed and instantaneous speed?",
    answerText:
      "Average speed equals total distance divided by total elapsed time over an entire journey. Instantaneous speed is your rate of travel at a single split-second moment, which is what your car dashboard speedometer displays. Speed is a scalar quantity, distinct from velocity which includes direction.",
  },
  {
    question: "Can I use this calculator for running or cycling pace?",
    answerText:
      "This tool calculates your average speed (in km/h, mph, and m/s) based on your travel distance and elapsed time. However, it does not calculate running pace expressed in minutes per kilometer (min/km) or minutes per mile (min/mi).",
  },
];

const HIGHWAY_SPEEDS_KMH = [40, 60, 80, 100, 120] as const;
const HIGHWAY_DISTANCES_KM = [50, 100, 250, 500] as const;

function formatExactTravelTime(distanceKm: number, speedKmh: number): string {
  const totalSeconds = Math.round((distanceKm / speedKmh) * 3600);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs === 0) {
    return secs > 0 ? `${mins} min ${secs} sec` : `${mins} min`;
  }
  return secs > 0 ? `${hrs} hr ${mins} min ${secs} sec` : `${hrs} hr ${mins} min`;
}

export default function SpeedDistanceTimePage() {
  return (
    <>
      <JsonLd data={webAppSchema} />

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Speed Distance Time Calculator", href: "/tools/speed-distance-time" },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Speed, Distance &amp; Time Calculator
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-3xl">
            Solve for speed, route distance, or trip duration. Input any two parameters to compute
            the third automatically, with unit conversions and formula explanations.
          </p>
        </header>

        {/* Calculator Component */}
        <div className="mb-12">
          <SpeedDistanceTimeCalculator />
        </div>

        {/* Educational Content */}
        <div className="space-y-10 text-gray-300 leading-relaxed border-t border-gray-800 pt-10">
          {/* Explanation of the 3 Formulas */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              The Three Kinematic Equations Explained
            </h2>
            <p className="mb-4 text-sm text-gray-300">
              The relationship between speed (<var className="font-mono text-gray-200 not-italic">s</var>),
              distance (<var className="font-mono text-gray-200 not-italic">d</var>), and time (
              <var className="font-mono text-gray-200 not-italic">t</var>) is represented by the
              classical kinematic speed triangle. By knowing any two quantities, you can determine the
              unknown value algebraically:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-xs uppercase font-semibold text-blue-400 mb-1">
                  1. Calculating Speed
                </div>
                <div className="font-mono text-xl font-bold text-white mb-2">
                  s = d ÷ t
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Speed is the rate at which distance changes over time. Divide total distance by the time taken to traverse it.
                </p>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-xs uppercase font-semibold text-blue-400 mb-1">
                  2. Calculating Distance
                </div>
                <div className="font-mono text-xl font-bold text-white mb-2">
                  d = s × t
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Distance is the total path length traveled. Multiply your average constant speed by the total duration of movement.
                </p>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-xs uppercase font-semibold text-blue-400 mb-1">
                  3. Calculating Time
                </div>
                <div className="font-mono text-xl font-bold text-white mb-2">
                  t = d ÷ s
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Time represents the elapsed duration of travel. Divide the journey distance by the average speed maintained.
                </p>
              </div>
            </div>
          </section>

          {/* Highway Travel Time Reference Table */}
          <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Highway Travel Time Reference Table (40–120 km/h)
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">
              Theoretical non-stop driving times for common Indian road distances across average
              speeds from <strong className="text-gray-200">40 km/h</strong> (city/ghat traffic) to{" "}
              <strong className="text-gray-200">120 km/h</strong> (expressway limit). Add extra
              margin for toll plazas, fuel halts, and city exits.
            </p>

            <p className="text-xs text-gray-400 mb-2 sm:hidden">
              Swipe horizontally to view all columns →
            </p>
            <div
              tabIndex={0}
              role="region"
              aria-label="Highway travel time reference table across 40 to 120 km/h"
              className="overflow-x-auto border border-gray-800 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <table className="w-full text-left text-xs sm:text-sm text-gray-300">
                <caption className="sr-only">
                  Travel duration across 50 km, 100 km, 250 km, and 500 km at average speeds of 40,
                  60, 80, 100, and 120 km/h
                </caption>
                <thead className="bg-gray-950 text-gray-300 uppercase text-xs border-b border-gray-800">
                  <tr>
                    <th scope="col" className="p-3.5 whitespace-nowrap">
                      Trip Distance
                    </th>
                    {HIGHWAY_SPEEDS_KMH.map((spd) => (
                      <th key={spd} scope="col" className="p-3.5 text-right whitespace-nowrap">
                        {spd} km/h
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 bg-gray-950/60">
                  {HIGHWAY_DISTANCES_KM.map((dist) => (
                    <tr key={dist} className="hover:bg-gray-900/60 transition-colors">
                      <th scope="row" className="p-3.5 font-semibold text-white whitespace-nowrap">
                        {dist} km
                      </th>
                      {HIGHWAY_SPEEDS_KMH.map((spd) => (
                        <td
                          key={spd}
                          className="p-3.5 text-right font-mono tabular-nums text-blue-400 font-semibold whitespace-nowrap"
                        >
                          {formatExactTravelTime(dist, spd)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Worked Step-by-Step Examples */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">
              Worked Step-by-Step Mathematical Examples
            </h2>
            <div className="space-y-4">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1 text-base">
                  Example 1: Finding Average Road Trip Speed
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  <strong>Problem:</strong> A family drives 240 kilometers from Bangalore to Mysore, taking exactly 3 hours and 30 minutes. What was their average speed?
                </p>
                <div className="bg-gray-950 p-4 rounded-lg font-mono text-xs space-y-1 text-gray-300">
                  <div>Step 1: Convert time into decimal hours: 3 hours + (30 ÷ 60) = 3.50 hours</div>
                  <div>Step 2: Apply formula: Speed = Distance ÷ Time = 240 km ÷ 3.50 hours</div>
                  <div className="text-blue-400 font-bold">
                    Result: Average Speed = 68.57 km/h (approx. 42.61 mph)
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1 text-base">
                  Example 2: Calculating Distance Covered
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  <strong>Problem:</strong> An express train cruises at a steady average speed of 110 km/h for 2 hours and 15 minutes. How far does it travel?
                </p>
                <div className="bg-gray-950 p-4 rounded-lg font-mono text-xs space-y-1 text-gray-300">
                  <div>Step 1: Convert minutes to hours: 15 ÷ 60 = 0.25 hours → Total time = 2.25 hours</div>
                  <div>Step 2: Apply formula: Distance = Speed × Time = 110 km/h × 2.25 hours</div>
                  <div className="text-blue-400 font-bold">
                    Result: Total Distance = 247.50 kilometers (approx. 153.79 miles)
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <h3 className="font-semibold text-white mb-1 text-base">
                  Example 3: Estimating Arrival Time
                </h3>
                <p className="text-xs text-gray-400 mb-3">
                  <strong>Problem:</strong> You need to travel 350 miles on a highway. If your target average speed is 70 mph, how long will the drive take?
                </p>
                <div className="bg-gray-950 p-4 rounded-lg font-mono text-xs space-y-1 text-gray-300">
                  <div>Step 1: Apply formula: Time = Distance ÷ Speed = 350 miles ÷ 70 mph = 5.00 hours</div>
                  <div>Step 2: Convert decimal hours to hours &amp; minutes: 5 hours and 0 minutes</div>
                  <div className="text-blue-400 font-bold">
                    Result: Estimated Travel Time = 5 hours 0 minutes
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Unit Consistency Rules */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Unit Consistency &amp; Conversion Rules
            </h2>
            <p className="text-sm text-gray-300 mb-4">
              To obtain mathematically correct results, units of distance and time must align before
              division or multiplication. The calculator supports distance in kilometers (km), miles
              (mi), and meters (m); speed in <code className="text-gray-200">km/h</code>,{" "}
              <code className="text-gray-200">mph</code>, <code className="text-gray-200">m/s</code>,
              and <code className="text-gray-200">knots</code>; and duration across hours, minutes,
              and seconds. Need standalone speed conversions into ft/s or Mach? Use our dedicated{" "}
              <Link href="/tools/speed-converter" className="text-blue-400 hover:underline font-medium">
                Speed Unit Converter
              </Link>
              .
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-300">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <h3 className="font-semibold text-white mb-1">
                  Metric &amp; SI Units (km, m, km/h, m/s, h/min/s)
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  When distance is in kilometers (km) and time in hours (h), speed resolves to
                  kilometers per hour (km/h). When distance is in meters (m) and time in seconds (s),
                  speed resolves to meters per second (m/s). Mixed hours, minutes, and seconds are
                  normalized into decimal hours (<code className="text-gray-200">h + min/60 + sec/3600</code>).
                </p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <h3 className="font-semibold text-white mb-1">
                  Imperial &amp; Nautical Speeds (miles, mph, knots)
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Statute miles (mi) pair directly with miles per hour (mph), while knots (1 nautical
                  mile/hour = 1.852 km/h) are supported for aviation and maritime routes. The calculator
                  automatically harmonizes mixed inputs (such as miles with km/h or meters with knots)
                  behind the scenes.
                </p>
              </div>
            </div>
          </section>

          {/* Real-World Practical Scenarios */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">
              Practical Everyday Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-400">
              <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
                <h3 className="text-white font-semibold mb-1">
                  <span aria-hidden="true">🚗</span> Road Trip Fuel &amp; Stop Planning
                </h3>
                <p className="text-xs">
                  Calculate required travel durations between fuel stations and scheduled stops on long-distance expressway driving routes.
                </p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
                <h3 className="text-white font-semibold mb-1">
                  <span aria-hidden="true">⏱️</span> Daily Commute Optimization
                </h3>
                <p className="text-xs">
                  Evaluate whether taking a highway route with higher speeds outweighs a shorter surface road with lower speed limits during heavy traffic hours.
                </p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
                <h3 className="text-white font-semibold mb-1">
                  <span aria-hidden="true">🚴</span> Athletic Training Splits
                </h3>
                <p className="text-xs">
                  Determine your average speed over a measured 5k, 10k, or cycling route to gauge training endurance and performance milestones.
                </p>
              </div>
              <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
                <h3 className="text-white font-semibold mb-1">
                  <span aria-hidden="true">📦</span> Logistics &amp; Delivery Estimation
                </h3>
                <p className="text-xs">
                  Fleet managers and delivery dispatchers can estimate arrival windows for transport vehicles across specified regional mileage legs.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Formula & Methodology Verification */}
        <FormulaVerificationNote
          formulaSummary="Classical kinematic equations: Speed (s) = d ÷ t, Distance (d) = s × t, and Time (t) = d ÷ s, with clock-time scaling (totalHours = h + min/60 + sec/3600) and harmonized km, mile (1.609344 km), meter, and knot (1.852 km/h) unit conversions."
          sourceNote="Computes constant average travel speed across elapsed time; real-world road trips vary with congestion, signals, and toll stops."
        />

        {/* Frequently Asked Questions */}
        <FaqSection title="Frequently Asked Questions (FAQ)" items={FAQS} />

        {/* Related Travel & Conversion Tools */}
        <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Explore Related Travel &amp; Calculation Tools
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Calculate speed conversions, fuel budgets, or track live travel speed across your journey.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/tools/speed-converter"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🔁</span> Speed Unit Converter
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Convert speed between km/h, mph, m/s, knots, ft/s, and Mach in real time.
              </div>
            </Link>
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">⛽</span> Fuel Cost Calculator
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Estimate total fuel required, journey expenditure, and cost per km.
              </div>
            </Link>
            <Link
              href="/guides/petrol-cost-for-100-km"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">📖</span> 100 km Petrol Cost Guide
              </div>
              <div className="text-xs text-gray-400 mt-1">
                See petrol litres and rupee cost benchmarks across bikes, hatchbacks, and SUVs.
              </div>
            </Link>
            <a
              href="https://speedometer.toolhub.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-950 border border-gray-800 hover:border-blue-500/50 p-3.5 rounded-xl transition-all group"
            >
              <div className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                <span aria-hidden="true">🚀</span> GPS Speedometer{" "}
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Track live travel velocity using device GPS in your mobile browser.
              </div>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
