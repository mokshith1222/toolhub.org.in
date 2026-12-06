import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { GUIDES, HOSTED_TOOLS, SITE_URL } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Indian Fuel, Land & CGPA Formula Guides",
  description:
    "Step-by-step Indian guides: car running cost per km, Bigha/Guntha/Cent land units, CBSE/VTU/JNTU CGPA formulas, and 100 km petrol budgets.",
  path: "/guides",
});

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Indian Fuel, Land & CGPA Formula Guides",
  description:
    "Educational guides and worked formulas for Indian vehicle owners, commuters, property buyers, and students.",
  url: `${SITE_URL}/guides`,
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "ToolHub",
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: GUIDES.length,
    itemListElement: GUIDES.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: `${SITE_URL}${guide.href}`,
      description: guide.description,
    })),
  },
};

export default function GuidesIndexPage() {
  const companionCalculators = HOSTED_TOOLS.filter(
    (tool) => tool.slug !== "word-character-counter"
  );

  return (
    <>
      <JsonLd data={collectionSchema} />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Guides" }]}
        />

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Practical Fuel, Land &amp; CGPA Guides
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Clear, formula-driven guides to help Indian commuters, drivers,
            landowners, and students understand real-world fuel expenses,
            regional land units, university CGPA formulas, and travel math.
          </p>
        </header>

        {/* Guides List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-blue-600/50 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${guide.badgeColor}`}
                >
                  {guide.badge}
                </span>
                <span className="text-xs text-gray-400">{guide.readTime}</span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-2 leading-snug">
                  <Link
                    href={guide.href}
                    className="hover:text-blue-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {guide.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {guide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-800 text-gray-300 text-xs px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={guide.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors w-fit mt-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
            Skip manual conversions and calculate fuel budgets, land plots, GST,
            loan EMIs, or travel times directly in your browser.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companionCalculators.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-blue-500/50 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span aria-hidden="true">{tool.icon}</span>
                  <span>{tool.shortName}</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
