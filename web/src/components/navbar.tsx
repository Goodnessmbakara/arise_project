"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/program", label: "Program" },
  { href: "/community", label: "Community" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[var(--color-border)] shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] font-extrabold text-xl tracking-tight text-[var(--color-akwa-orange)]"
        >
          ARISE ICT Hub
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href
                  ? "text-[var(--color-akwa-orange)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="ml-2 px-4 py-2 rounded-full bg-[var(--color-akwa-orange)] text-white text-sm font-semibold hover:bg-[var(--color-akwa-orange-dark)] transition-colors"
          >
            Apply Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[var(--color-text)]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-white px-6 py-4 flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`text-sm font-medium ${
                pathname === href
                  ? "text-[var(--color-akwa-orange)]"
                  : "text-[var(--color-text-muted)]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/apply"
            onClick={() => setOpen(false)}
            className="w-full text-center px-4 py-2 rounded-full bg-[var(--color-akwa-orange)] text-white text-sm font-semibold"
          >
            Apply Now
          </Link>
        </div>
      )}
    </header>
  );
}
