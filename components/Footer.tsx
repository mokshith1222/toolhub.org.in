import Link from "next/link";
import { EXTERNAL_TOOLS, GUIDES, HOSTED_TOOLS } from "@/lib/catalog";

const INFO_LINKS = [
  { href: "/about", label: "About ToolHub" },
  { href: "/contact", label: "Contact & Suggestions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm font-black tracking-wide">
                TOOL
              </span>
              <span className="text-blue-400">Hub</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Fast, privacy-focused online calculators and unit converters for
              India. Zero installation, client-side execution, and completely
              free to use.
            </p>
          </div>

          {/* Online Utilities */}
          <div>
            <h2 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Online Utilities
            </h2>
            <ul className="space-y-2 text-sm text-gray-400">
              {HOSTED_TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span aria-hidden="true">{tool.icon}</span>
                    <span>{tool.shortName}</span>
                  </Link>
                </li>
              ))}
              {EXTERNAL_TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span aria-hidden="true">{tool.icon}</span>
                    <span>{tool.shortName} (Live)</span>
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/tools"
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  View All Tools →
                </Link>
              </li>
            </ul>
          </div>

          {/* Practical Guides */}
          <div>
            <h2 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Practical Guides
            </h2>
            <ul className="space-y-2 text-sm text-gray-400">
              {GUIDES.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={guide.href}
                    className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {guide.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/guides"
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Browse All Guides →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Info */}
          <div>
            <h2 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Information
            </h2>
            <ul className="space-y-2 text-sm text-gray-400">
              {INFO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
          <div>© {year} ToolHub (toolhub.org.in). Built by Mokshith Naik.</div>
          <div className="text-gray-400 text-[11px]">
            Calculations run client-side in your browser.
          </div>
        </div>
      </div>
    </footer>
  );
}
