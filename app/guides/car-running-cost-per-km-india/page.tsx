import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Car Running Cost Per KM in India: Formula & Comparison",
  },
  description:
    "Learn how to calculate car running cost per km in India. Discover the formula, tank-to-tank mileage method, and compare Petrol, Diesel, CNG, and EV costs.",
  alternates: { canonical: "https://toolhub.org.in/guides/car-running-cost-per-km-india" },
  openGraph: {
    type: "article",
    locale: "en_IN",
    siteName: "ToolHub",
    url: "https://toolhub.org.in/guides/car-running-cost-per-km-india",
    title: "Car Running Cost Per KM in India: Formula, Mileage & Fuel Comparison | ToolHub",
    description:
      "Learn how to calculate car running cost per km in India. Discover the formula, tank-to-tank mileage method, and compare Petrol, Diesel, CNG, and EV costs.",
  },
  twitter: {
    card: "summary",
    title: "Car Running Cost Per KM in India: Formula & Fuel Comparison | ToolHub",
    description:
      "Calculate your car running cost per km in India. Learn the fuel formula, practical tank-to-tank mileage method, and compare Petrol, Diesel, CNG, and EV.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Car Running Cost Per KM in India: Formula, Mileage & Fuel Comparison",
  description:
    "Learn how to calculate car running cost per km in India. Discover the formula, tank-to-tank mileage method, and compare Petrol, Diesel, CNG, and EV costs.",
  url: "https://toolhub.org.in/guides/car-running-cost-per-km-india",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://toolhub.org.in/guides/car-running-cost-per-km-india",
  },
  inLanguage: "en-IN",
  image: ["https://toolhub.org.in/logo.png"],
  datePublished: "2026-11-30T00:00:00.000Z",
  dateModified: "2026-11-30T00:00:00.000Z",
  author: {
    "@type": "Person",
    name: "Mokshith Naik",
    url: "https://toolhub.org.in/about",
  },
  publisher: {
    "@type": "Organization",
    name: "ToolHub",
    url: "https://toolhub.org.in",
    logo: {
      "@type": "ImageObject",
      url: "https://toolhub.org.in/logo.png",
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a typical car fuel running cost per km in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Using illustrative benchmarks (petrol at ₹102/L delivering 15 km/L, and diesel at ₹88/L delivering 18 km/L), the estimated fuel running cost is ₹6.80 per km for petrol and ₹4.89 per km for diesel. These figures represent illustrative calculation examples to demonstrate the formula; they are not national averages or manufacturer guarantees. Your actual running cost depends on your local pump rates and your car's measured fuel economy.",
      },
    },
    {
      "@type": "Question",
      name: "Does running cost per km include maintenance and insurance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Fuel running cost per kilometre strictly measures money spent on fuel or electrical energy to propel the car. Full vehicle ownership cost requires adding periodic servicing, insurance, road taxes, replacement tyres, loan financing, and vehicle depreciation.",
      },
    },
    {
      "@type": "Question",
      name: "Why does actual mileage differ from ARAI test figures?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Official test figures are certified in standardized laboratory dynamometer environments under predetermined driving cycles (such as MIDC under AIS-137 Part 3). In everyday Indian driving, factors such as traffic congestion, frequent stops, climate control usage, passenger loads, and road conditions generally result in lower real-world fuel economy.",
      },
    },
    {
      "@type": "Question",
      name: "Is CNG always cheaper per kilometre than petrol?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When calculated using illustrative baseline rates (such as CNG at ₹82/kg delivering 24 km/kg versus petrol at ₹102/L delivering 15 km/L), CNG shows lower operational fuel running costs (approx. ₹3.42/km vs ₹6.80/km). However, actual savings depend on regional fuel pump prices and individual vehicle efficiencies.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is the tank-to-tank mileage method?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The tank-to-tank method is widely regarded as a practical empirical estimate for everyday drivers. Its consistency depends on refuelling practices, such as using the same fuel pump where practical and stopping at the first automatic nozzle cut-off rather than manually topping up.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://toolhub.org.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Guides",
      item: "https://toolhub.org.in/guides",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Car Running Cost Per KM in India",
      item: "https://toolhub.org.in/guides/car-running-cost-per-km-india",
    },
  ],
};

export default function CarRunningCostPerKmIndiaGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 py-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
          <ol className="flex items-center gap-2 flex-wrap">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/guides" className="hover:text-blue-400 transition-colors">
                Guides
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-200 font-medium truncate max-w-xs sm:max-w-none">
              Car Running Cost Per KM in India
            </li>
          </ol>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <div className="inline-block text-xs uppercase tracking-wider font-semibold text-blue-400 bg-blue-950/60 border border-blue-800/60 px-3 py-1 rounded-full mb-3">
            Vehicle Running Cost Guide
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Car Running Cost Per KM in India: Formula, Mileage &amp; Fuel Comparison
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
            Driving in India means navigating congested city commutes, fluctuating fuel prices, and
            manufacturer mileage claims that rarely match daily driving conditions. While car brochures
            promote official ARAI test figures, what directly affects your monthly budget is your{" "}
            <strong className="text-white">car running cost per km in India</strong>.
          </p>

          {/* Core Formula Highlight */}
          <div className="bg-blue-950/40 border border-blue-800/60 rounded-2xl p-6">
            <h2 className="text-base font-bold text-white mb-2">
              The Direct Running Cost Formula
            </h2>
            <div className="bg-gray-950 p-4 rounded-xl font-mono text-sm sm:text-base text-yellow-300 border border-gray-800 text-center">
              Running Cost per km (₹/km) = Fuel Price per Unit (₹) ÷ Vehicle Mileage (km per unit)
            </div>
            <p className="text-xs sm:text-sm text-gray-300 mt-3 leading-relaxed">
              For example, if petrol costs an illustrative <strong>₹102 per litre</strong> and your car achieves{" "}
              <strong>15 km/L</strong> in city traffic, your estimated fuel running cost is{" "}
              <strong className="text-green-400">₹6.80 per kilometre</strong>.
            </p>
          </div>
        </header>

        {/* Section 1: Fuel Running Cost vs Total Ownership Cost */}
        <section className="mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            1. Fuel Running Cost vs. Total Ownership Cost
          </h2>
          <p>
            Before calculating, it is helpful to distinguish between your direct running cost and your total
            cost of ownership (TCO).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-blue-400 text-base mb-2">
                Fuel or Energy Running Cost
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Measures only the variable money spent on petrol, diesel, CNG, or electricity to move your
                car. It answers a simple question: <em>If I drive 50 kilometres today, how much fuel money
                leaves my wallet?</em>
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h3 className="font-semibold text-yellow-400 text-base mb-2">
                Total Cost of Ownership (TCO)
              </h3>
              <ul className="list-disc list-inside text-xs sm:text-sm text-gray-300 space-y-1">
                <li>Annual insurance premiums</li>
                <li>Scheduled maintenance and servicing</li>
                <li>Wear-and-tear items (tyres, brake pads)</li>
                <li>Vehicle depreciation over time</li>
                <li>Financing charges or loan interest</li>
              </ul>
            </div>
          </div>

          <p>
            While full ownership costs are vital when evaluating whether to buy a car, your fuel running cost
            is the figure you use for daily commuting budgets, road trip planning, and ridesharing splits.
          </p>

          {/* Soft CTA Box */}
          <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/20 border border-blue-800/50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-semibold text-base mb-1">
                Check your numbers without doing manual division
              </h3>
              <p className="text-xs text-gray-300">
                Enter your city&apos;s current fuel rate and your measured mileage to view your estimated per-kilometre expense.
              </p>
            </div>
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Open Fuel Cost Calculator →
            </Link>
          </div>
        </section>

        {/* Section 2: Tank-to-Tank Method */}
        <section className="mb-10 space-y-5 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            2. How to Estimate Real-World Mileage (The Tank-to-Tank Method)
          </h2>
          <p>
            To calculate a realistic cost per kilometre, you need a dependable estimate of your car&apos;s
            mileage in everyday driving conditions.
          </p>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Why Official Test Figures Differ
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              In India, statutory fuel consumption values published by manufacturers are measured during
              type-approval testing in accordance with Automotive Industry Standard <strong>AIS-137 (Part 3)</strong>.
              Authorized testing agencies, such as the Automotive Research Association of India (ARAI), run
              light-duty vehicles on a chassis dynamometer following the Modified Indian Driving Cycle (MIDC).
              The MIDC consists of an urban cycle simulating lower-speed city traffic and an extra-urban cycle
              simulating higher-speed driving under controlled ambient temperatures, predefined gear shifts,
              and smooth acceleration profiles.
            </p>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Because these statutory laboratory dynamometer cycles eliminate unpredictable real-world
              variables—such as stop-and-go congestion, uneven road surfaces, high payloads, and continuous air
              conditioning in extreme heat—everyday real-world fuel economy is generally lower than published
              AIS-137 test figures.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
            <h3 className="text-lg font-semibold text-white">
              Understanding Dashboard Digital MIDs
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Most modern passenger vehicles display an average fuel economy readout on the Multi-Information
              Display (MID). In many modern fuel-injected vehicles, the engine control unit (ECU) estimates this
              figure based on fuel injector pulse timing and vehicle speed sensor data over rolling calculation
              windows. Because calculation algorithms and sensor sampling rates vary between manufacturers and
              models, digital dashboard readouts serve as convenient relative indicators rather than absolute
              measurements.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
            <h3 className="text-lg font-semibold text-white">
              The 4-Step Tank-to-Tank Practical Method
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              The tank-to-tank method is widely used as a practical empirical estimate of real-world fuel economy:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <strong className="text-white">Fill to Auto-Cut:</strong> Visit a fuel station and fill your tank
                until the dispenser nozzle clicks off automatically.
              </li>
              <li>
                <strong className="text-white">Reset the Trip Meter:</strong> Reset your trip odometer (Trip A)
                to <code className="text-blue-400">0.0 km</code>.
              </li>
              <li>
                <strong className="text-white">Drive Normal Routes:</strong> Drive your routine daily commute or
                highway routes for a representative sample distance (a range of 150 to 250 km is commonly suggested
                to smooth out short-trip anomalies, though any substantial distance works).
              </li>
              <li>
                <strong className="text-white">Refill at the Same Pump:</strong> Return to the same fuel pump and
                dispenser where practical. Refill until the nozzle clicks off automatically, and record the exact
                litres pumped.
              </li>
            </ol>

            <div className="bg-yellow-950/30 border border-yellow-800/50 rounded-xl p-4 text-xs text-yellow-200/90 leading-relaxed">
              <strong>Consistency and Safety Note on Overfilling:</strong> Fuel dispenser nozzles vary slightly in
              cut-off sensitivity, and fuel expands with ambient temperature. Avoid repeatedly topping up or
              rocking the vehicle after the nozzle automatically clicks off. As documented by the U.S.
              Environmental Protection Agency (EPA) and automotive manufacturers, forcing fuel past the automatic
              shut-off eliminates the fuel tank&apos;s engineered vapor expansion space. This can force raw liquid
              fuel into parts of the evaporative emission control (EVAP) system and potentially damage components
              such as the charcoal canister.
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">
                Mileage Math Walkthrough
              </div>
              <p className="text-xs sm:text-sm text-gray-300 mb-2">
                Suppose your trip odometer reads <strong>225.0 km</strong> upon returning to the station, and the
                pump dispenses <strong>15.0 litres</strong> to the automatic cut-off:
              </p>
              <div className="font-mono text-sm text-yellow-300">
                Estimated Mileage = 225.0 km ÷ 15.0 litres = 15.0 km/L
              </div>
            </div>
          </div>

          {/* Medium CTA */}
          <div className="bg-gray-900 border border-blue-800/50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-semibold text-base mb-1">
                Estimate your car&apos;s running cost per kilometre
              </h3>
              <p className="text-xs text-gray-300">
                Enter your commute distance and local fuel price to get an estimated trip and monthly fuel cost breakdown.
              </p>
            </div>
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Calculate Fuel Cost →
            </Link>
          </div>
        </section>

        {/* Section 3: Fuel Comparison */}
        <section className="mb-10 space-y-5 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            3. Fuel Running Cost Comparison: Petrol, Diesel, CNG &amp; EV
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            <em>
              Disclaimer: The fuel prices, domestic electricity tariffs, and mileage figures below are illustrative
              baseline assumptions to demonstrate the math. Actual running costs vary based on state taxes, local
              pump rates, driving habits, and vehicle condition.
            </em>
          </p>

          <div className="overflow-x-auto border border-gray-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm text-gray-300">
              <thead className="bg-gray-900 text-gray-400 uppercase text-xs border-b border-gray-800 font-semibold">
                <tr>
                  <th className="p-3.5">Power Source</th>
                  <th className="p-3.5">Illustrative Price / Unit</th>
                  <th className="p-3.5">Illustrative Mileage</th>
                  <th className="p-3.5">Resulting Cost per KM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950/60 font-mono">
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">Petrol</td>
                  <td className="p-3.5">₹102.00 / L</td>
                  <td className="p-3.5">15.0 km/L</td>
                  <td className="p-3.5 text-white font-bold">₹6.80 / km</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">Diesel</td>
                  <td className="p-3.5">₹88.00 / L</td>
                  <td className="p-3.5">18.0 km/L</td>
                  <td className="p-3.5 text-white font-bold">₹4.89 / km</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">CNG</td>
                  <td className="p-3.5">₹82.00 / kg</td>
                  <td className="p-3.5">24.0 km/kg</td>
                  <td className="p-3.5 text-green-400 font-bold">₹3.42 / km</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-sans font-medium text-white">Electric (EV)</td>
                  <td className="p-3.5">₹9.00 / kWh</td>
                  <td className="p-3.5">7.0 km/kWh</td>
                  <td className="p-3.5 text-green-400 font-bold">₹1.29 / km</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Petrol Passenger Cars</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                At an illustrative ₹102.00/L and mixed city mileage of 15.0 km/L:{" "}
                <code className="text-white">₹102.00 ÷ 15.0 = ₹6.80/km</code>.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Diesel Passenger Cars</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                At an illustrative ₹88.00/L and assumed mileage of 18.0 km/L:{" "}
                <code className="text-white">₹88.00 ÷ 18.0 = ₹4.89/km</code>.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Factory-Fitted CNG Cars</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                At an illustrative ₹82.00/kg and 24.0 km/kg:{" "}
                <code className="text-green-400">₹82.00 ÷ 24.0 = ₹3.42/km</code> (approx. 49.7% lower than the
                illustrative petrol baseline; actual savings depend on local prices and vehicle efficiency).
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Electric Vehicles (Home Charging)</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Assuming an illustrative residential tariff of ₹9.00/kWh and 7.0 km/kWh:{" "}
                <code className="text-green-400">₹9.00 ÷ 7.0 = ₹1.29/km</code>.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300">
            Planning a fixed 100-kilometre highway drive and want to see total litres and trip cost across
            vehicle types? Read our companion guide on{" "}
            <Link href="/guides/petrol-cost-for-100-km" className="text-blue-400 hover:underline font-medium">
              How Much Petrol Will a 100 km Trip Cost?
            </Link>
          </p>
        </section>

        {/* Section 4: Daily, Monthly & Annual Commute */}
        <section className="mb-10 space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            4. Calculating Daily, Monthly, and Annual Commute Expenses
          </h2>
          <p>
            Once you know your vehicle&apos;s running cost per kilometre, you can project recurring office
            commute budgets. Remember to double your one-way distance to account for both the morning drive and
            evening return trip:
          </p>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 font-mono text-xs sm:text-sm text-yellow-300 space-y-2">
            <div>Daily Commute Cost = Daily Round-Trip KM × Cost per KM</div>
            <div>Monthly Commute Expense = Daily Commute Cost × Working Days per Month</div>
            <div>Annual Commute Expense = Monthly Expense × 12</div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-2">
            <h3 className="text-base font-semibold text-white">
              Practical Commute Calculation Example
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              Assume you drive an 18 km one-way route in an illustrative petrol car costing ₹6.80/km across 22
              working days per month:
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm text-gray-300 space-y-1 font-mono">
              <li>Daily Round Trip: 18.0 km × 2 = 36.0 km/day</li>
              <li>Daily Commute Cost: 36.0 km × ₹6.80/km = ₹244.80/day</li>
              <li>Monthly Expense (22 Days): ₹244.80 × 22 = ₹5,385.60/month</li>
              <li>Annual Fuel Expense: ₹5,385.60 × 12 = ₹64,627.20/year</li>
            </ul>
          </div>

          <p className="text-xs sm:text-sm text-gray-300">
            You can automate this calculation with built-in round-trip toggles and commute day presets in our{" "}
            <Link href="/tools/fuel-cost-calculator" className="text-blue-400 hover:underline font-medium">
              Fuel Cost &amp; Mileage Calculator
            </Link>
            .
          </p>
        </section>

        {/* Section 5: Everyday Driving Factors */}
        <section className="mb-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            5. Everyday Driving Factors That Influence Running Costs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300">
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Traffic Congestion &amp; Prolonged Idling</h3>
              <p className="text-gray-400 leading-relaxed">
                When stationary in city traffic with the engine running, your vehicle consumes fuel while covering
                zero distance. Shutting off the engine during prolonged, stationary gridlock or waiting for
                passengers helps conserve fuel.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Air Conditioning Demand</h3>
              <p className="text-gray-400 leading-relaxed">
                The air conditioner compressor draws mechanical power from the engine or electrical energy from
                the high-voltage battery, increasing overall fuel or energy running cost during summer months.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Cold Tyre Inflation Pressure</h3>
              <p className="text-gray-400 leading-relaxed">
                Under-inflated tyres increase rolling resistance. Following the vehicle manufacturer&apos;s
                recommended cold tyre pressure (on the door-pillar placard or owner&apos;s manual) helps preserve
                fuel efficiency.
              </p>
            </div>
            <div className="bg-gray-950 border border-gray-800/80 rounded-xl p-4">
              <h3 className="font-semibold text-white mb-1">Cruising Speeds &amp; Throttle Input</h3>
              <p className="text-gray-400 leading-relaxed">
                Smooth cruising keeps RPM in an efficient band. To plan road trip durations alongside speed, explore
                our{" "}
                <Link href="/tools/speed-distance-time" className="text-blue-400 hover:underline">
                  Speed, Distance &amp; Time Calculator
                </Link>{" "}
                and{" "}
                <Link href="/tools/speed-converter" className="text-blue-400 hover:underline">
                  Speed Unit Converter
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="mb-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                What is a typical car fuel running cost per km in India?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Using our illustrative benchmarks (petrol at ₹102/L delivering 15 km/L, and diesel at ₹88/L
                delivering 18 km/L), the estimated fuel running cost is <strong className="text-gray-200">₹6.80 per km</strong>{" "}
                for petrol and <strong className="text-gray-200">₹4.89 per km</strong> for diesel. These figures
                represent illustrative calculation examples to demonstrate the formula; they are not national
                averages or manufacturer guarantees. Your actual running cost depends on your local pump rates
                and measured fuel economy.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                Does running cost per km include maintenance and insurance?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                No. Fuel running cost per kilometre strictly measures money spent on fuel or electrical energy to
                propel the car. Full vehicle ownership cost requires adding periodic servicing, insurance, road
                taxes, replacement tyres, loan financing, and vehicle depreciation.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                Why does actual mileage differ from ARAI test figures?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Official test figures are certified in standardized laboratory dynamometer environments under
                predetermined driving cycles (such as MIDC under AIS-137 Part 3). In everyday Indian driving,
                factors such as traffic congestion, frequent stops, climate control usage, passenger loads, and
                road conditions generally result in lower real-world fuel economy.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                Is CNG always cheaper per kilometre than petrol?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                When calculated using illustrative baseline rates (such as CNG at ₹82/kg delivering 24 km/kg
                versus petrol at ₹102/L delivering 15 km/L), CNG shows lower operational fuel running costs
                (approx. ₹3.42/km vs ₹6.80/km). However, actual savings depend on regional fuel pump prices and
                individual vehicle efficiencies.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                How accurate is the tank-to-tank mileage method?
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                The tank-to-tank method is widely regarded as a practical empirical estimate for everyday drivers.
                Its consistency depends on refuelling practices, such as using the same fuel pump where practical
                and stopping at the first automatic nozzle cut-off rather than manually topping up.
              </p>
            </div>
          </div>
        </section>

        {/* Strong CTA */}
        <section className="mb-10 bg-gradient-to-r from-blue-900/40 to-indigo-900/30 border border-blue-700/60 rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">
            Plan Your Commute Budget &amp; Road Trip Fuel Costs
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto mb-5 leading-relaxed">
            Calculate your estimated per-km cost, evaluate one-way or round-trip fuel expenses, and plan
            your monthly vehicle budget with ToolHub&apos;s browser-based tools—no account registration required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/tools/fuel-cost-calculator"
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Launch Fuel Cost Calculator →
            </Link>
            <Link
              href="/guides"
              className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm border border-gray-700"
            >
              Browse All Guides
            </Link>
          </div>
        </section>

        {/* Sources and Further Reading */}
        <section className="border-t border-gray-800 pt-8 text-xs sm:text-sm text-gray-400 space-y-3">
          <h2 className="text-lg font-bold text-white">Sources and Further Reading</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong className="text-gray-200">MoRTH / ARAI AIS-137 (Part 3) Testing Standards:</strong> Official
              document covering type-approval fuel consumption measurement for M1 and N1 vehicles under the
              Modified Indian Driving Cycle (MIDC):{" "}
              <a
                href="https://morth.nic.in/sites/default/files/ASI/File4475.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                MoRTH AIS-137 (Part 3) PDF
              </a>{" "}
              |{" "}
              <a
                href="https://www.araiindia.com/downloads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                ARAI AIS Downloads
              </a>
              .
            </li>
            <li>
              <strong className="text-gray-200">U.S. EPA Vehicle Refuelling Guidance:</strong> Advisory on
              avoiding topping off beyond automatic shut-off to protect evaporative emissions components:{" "}
              <a
                href="https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/714cf2672631269e852570d60070fe91.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                U.S. EPA Consumer Advisory on Refueling
              </a>
              .
            </li>
          </ol>
        </section>
      </article>
    </>
  );
}
