"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export interface NavItem {
  href: string;
  label: string;
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavbarActiveLink({ href, label }: NavItem) {
  const pathname = usePathname() ?? "";
  const active = isRouteActive(pathname, href);
  const exact = pathname === href;

  return (
    <Link
      href={href}
      aria-current={exact ? "page" : undefined}
      className={`px-1.5 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
        active
          ? "text-blue-400 font-semibold"
          : "text-gray-300 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );
}

export default function NavbarMobileMenu({
  links,
}: {
  links: readonly NavItem[];
}) {
  const pathname = usePathname() ?? "";
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath !== null && openPath === pathname;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpenPath(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  const toggleMenu = () => {
    setOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="md:hidden p-2 -mr-2 text-gray-300 hover:text-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        {open ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-b border-gray-800 px-4 pt-2 pb-4 shadow-2xl"
        >
          <ul className="flex flex-col gap-1 text-sm mt-1">
            {links.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const exact = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={exact ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`block px-3 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      active
                        ? "bg-gray-800/80 text-blue-400 font-semibold"
                        : "text-gray-300 hover:text-white hover:bg-gray-800/40"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="pt-3 mt-2 border-t border-gray-800">
            <Link
              href="/tools/fuel-cost-calculator"
              onClick={() => setOpenPath(null)}
              className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Fuel Cost Calculator
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
