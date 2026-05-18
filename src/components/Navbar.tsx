"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0f172a] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M16 2L3 10v4h2v14h22V14h2v-4L16 2z"
                fill="#f97316"
                stroke="#f97316"
                strokeWidth="1"
              />
              <path
                d="M12 28V20h8v8"
                fill="#0f172a"
                stroke="#fff"
                strokeWidth="1.5"
              />
              <path
                d="M16 2L3 10h26L16 2z"
                fill="#ea6c0a"
              />
            </svg>
            <span className="text-white font-bold text-lg leading-tight">
              Peak Shield <span className="text-[#f97316]">Roofing</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:5558472910"
              className="text-[#f97316] font-semibold text-sm hover:text-orange-400 transition-colors"
            >
              📞 (555) 847-2910
            </a>
            <Link
              href="#contact"
              className="bg-[#f97316] hover:bg-orange-500 text-white font-bold text-sm px-4 py-2 rounded-md transition-colors"
            >
              Get Free Inspection
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#f97316]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#1e293b] border-t border-slate-700 px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-white font-medium py-1 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href="tel:5558472910"
              className="text-[#f97316] font-semibold text-sm"
            >
              📞 (555) 847-2910
            </a>
            <Link
              href="#contact"
              className="bg-[#f97316] hover:bg-orange-500 text-white font-bold text-sm px-4 py-2 rounded-md text-center transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Get Free Inspection
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
