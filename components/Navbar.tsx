import Link from "next/link";
import NavbarMobileMenu, {
  NavbarActiveLink,
  type NavItem,
} from "@/components/NavbarMobileMenu";

const NAV_LINKS: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800">
      <nav aria-label="Primary navigation" className="relative">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-white rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm font-black tracking-wide">
              TOOL
            </span>
            <span className="text-blue-400">Hub</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <NavbarActiveLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            href="/tools/fuel-cost-calculator"
            className="hidden md:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Fuel Cost Calculator
          </Link>

          {/* Mobile Drawer & Active Navigation */}
          <NavbarMobileMenu links={NAV_LINKS} />
        </div>
      </nav>
    </header>
  );
}
