import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Practical Travel, Mileage & Fuel Cost Guides",
  description:
    "Explore practical, step-by-step Indian driving and calculation guides on ToolHub — calculate car running cost per km, 100 km petrol expenses, and real-world mileage.",
  alternates: { canonical: "https://toolhub.org.in/guides" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ToolHub",
    url: "https://toolhub.org.in/guides",
    title: "Practical Travel, Mileage & Fuel Cost Guides | ToolHub",
    description:
      "Step-by-step mathematical guides to calculate fuel running costs, real-world vehicle mileage, and commute budgets in India.",
  },
  twitter: {
    card: "summary",
    title: "Practical Travel, Mileage & Fuel Cost Guides | ToolHub",
    description:
      "Step-by-step mathematical guides to calculate fuel running costs, real-world vehicle mileage, and commute budgets in India.",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ToolHub Practical Guides",
  description:
    "Educational guides and worked formulas for Indian vehicle owners, daily commuters, and travelers.",
  url: "https://toolhub.org.in/guides",
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "ToolHub",
    url: "https://toolhub.org.in",
  },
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
  ],
};

const guides = [
  {
    title: "Car Running Cost Per KM in India: Formula, Mileage & Fuel Comparison",
    description:
      "Learn the exact running cost formula, how to measure real-world mileage with the tank-to-tank method, and compare Petrol, Diesel, CNG, and EV running costs using illustrative examples.",
    href: "/guides/car-running-cost-per-km-india",
    badge: "New Guide",
    badgeColor: "bg-blue-950 text-blue-300 border-blue-800/60",
    readTime: "7 min read",
    tags: ["Fuel Running Cost", "Tank-to-Tank", "Petrol / Diesel / CNG / EV"],
  },
  {
    title: "How Much Petrol Will a 100 km Trip Cost? Formula, Mileage & Examples",
    description:
      "Calculate petrol volume (litres) and trip expenditure in ₹ for a 100 km drive across motorcycles, scooters, hatchbacks, sedans, and SUVs.",
    href: "/guides/petrol-cost-for-100-km",
    badge: "Travel Economics",
    badgeColor: "bg-green-950 text-green-300 border-green-800/60",
    readTime: "5 min read",
    tags: ["100 km Trip", "Two-Wheelers", "Cars"],
  },
];

export default function GuidesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-200 font-medium">Guides</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Practical Travel &amp; Calculation Guides
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Clear, formula-driven guides to help Indian commuters, drivers, and students understand
            real-world fuel expenses, mileage tracking, and speed calculations.
          </p>
        </header>

        {/* Guides List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {guides.map((guide) => (
            <article
              key={guide.href}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-blue-600/50 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${guide.badgeColor}`}
                >
                  {guide.badge}
                </span>
                <span className="text-xs text-gray-500">{guide.readTime}</span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-2 leading-snug">
                  <Link href={guide.href} className="hover:text-blue-400 transition-colors">
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed">{guide.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-800 text-gray-400 text-xs px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={guide.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors w-fit mt-1"
              >
                Read Full Guide →
              </Link>
            </article>
          ))}
        </div>

        {/* Companion Calculators CTA */}
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-2">
            Ready to Calculate Your Own Numbers?
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            Skip the manual division and estimate your journey expenses or travel durations directly in your browser.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/tools/fuel-cost-calculator"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                ⛽ Fuel Cost Calculator
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Calculate trip fuel cost, cost per km, and monthly commute expenses.
              </p>
            </Link>
            <Link
              href="/tools/speed-distance-time"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                ⏱️ Speed, Distance &amp; Time
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Solve for trip speed, total distance, or journey duration.
              </p>
            </Link>
            <Link
              href="/tools/speed-converter"
              className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                🔁 Speed Unit Converter
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Convert between km/h, mph, m/s, knots, ft/s, and Mach.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
